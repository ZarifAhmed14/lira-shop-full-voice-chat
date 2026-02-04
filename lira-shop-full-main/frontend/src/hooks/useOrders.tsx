import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./useAuth";
import { useCart } from "./useCart";
import { toast } from "@/hooks/use-toast";

interface OrderItem {
  id: string;
  product_name: string;
  product_price: number;
  quantity: number;
  product_id: string | null;
}

interface Order {
  id: string;
  total_amount: number;
  status: string;
  shipping_address: string | null;
  phone: string | null;
  created_at: string;
  order_items: OrderItem[];
}

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  const fetchOrders = async () => {
    if (!user) {
      setOrders([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const { data, error } = await supabase
      .from("orders")
      .select(`
        id,
        total_amount,
        status,
        shipping_address,
        phone,
        created_at,
        order_items (
          id,
          product_name,
          product_price,
          quantity,
          product_id
        )
      `)
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching orders:", error);
    } else {
      setOrders((data as unknown as Order[]) || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, [user]);

  return { orders, loading, refetch: fetchOrders };
};

export const useCheckout = () => {
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { items, clearCart, totalPrice } = useCart();

  const checkout = async (shippingAddress: string, phone: string) => {
    if (!user) {
      toast({
        title: "লগইন করুন",
        description: "অর্ডার করতে প্রথমে লগইন করুন।",
        variant: "destructive",
      });
      return null;
    }

    if (items.length === 0) {
      toast({
        title: "কার্ট খালি",
        description: "কার্টে প্রোডাক্ট যোগ করুন।",
        variant: "destructive",
      });
      return null;
    }

    setLoading(true);

    // Create order
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        user_id: user.id,
        total_amount: totalPrice,
        shipping_address: shippingAddress,
        phone: phone,
        status: "pending",
      })
      .select()
      .single();

    if (orderError || !order) {
      toast({
        title: "ত্রুটি",
        description: "অর্ডার তৈরি করতে সমস্যা হয়েছে।",
        variant: "destructive",
      });
      setLoading(false);
      return null;
    }

    // Create order items
    const orderItems = items.map((item) => ({
      order_id: order.id,
      product_id: item.product_id,
      product_name: item.product?.name || "",
      product_price: Number(item.product?.price) || 0,
      quantity: item.quantity,
    }));

    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(orderItems);

    if (itemsError) {
      toast({
        title: "ত্রুটি",
        description: "অর্ডার আইটেম যোগ করতে সমস্যা হয়েছে।",
        variant: "destructive",
      });
      setLoading(false);
      return null;
    }

    // Clear cart after successful order
    await clearCart();

    toast({
      title: "অর্ডার সফল!",
      description: "আপনার অর্ডার সফলভাবে প্লেস হয়েছে।",
    });

    setLoading(false);
    return order;
  };

  return { checkout, loading };
};
