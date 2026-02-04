import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import { useCheckout } from "@/hooks/useOrders";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ShoppingBag, ArrowLeft, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { toast } from "@/hooks/use-toast";

const checkoutSchema = z.object({
  address: z.string().trim().min(10, { message: "সম্পূর্ণ ঠিকানা দিন" }).max(500),
  phone: z.string().trim().regex(/^01[3-9]\d{8}$/, { message: "সঠিক ফোন নম্বর দিন (01XXXXXXXXX)" }),
});

const Checkout = () => {
  const { items, totalPrice } = useCart();
  const { user } = useAuth();
  const { checkout, loading } = useCheckout();
  const navigate = useNavigate();
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [orderComplete, setOrderComplete] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center h-[calc(100vh-80px)]">
          <div className="text-center">
            <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-2xl font-display text-foreground mb-2">লগইন করুন</h2>
            <p className="text-muted-foreground">চেকআউট করতে প্রথমে লগইন করুন</p>
          </div>
        </div>
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center h-[calc(100vh-80px)]">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-3xl font-display font-bold text-foreground mb-2">
              অর্ডার সফল!
            </h2>
            <p className="text-muted-foreground mb-6">
              আপনার অর্ডার সফলভাবে প্লেস হয়েছে
            </p>
            <div className="flex gap-4 justify-center">
              <Button onClick={() => navigate("/orders")}>
                অর্ডার দেখুন
              </Button>
              <Button variant="outline" onClick={() => navigate("/products")}>
                আরও শপিং করুন
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center h-[calc(100vh-80px)]">
          <div className="text-center">
            <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-2xl font-display text-foreground mb-2">কার্ট খালি</h2>
            <p className="text-muted-foreground mb-4">প্রথমে প্রোডাক্ট যোগ করুন</p>
            <Button onClick={() => navigate("/products")}>
              প্রোডাক্ট দেখুন
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = checkoutSchema.safeParse({ address, phone });
    if (!validation.success) {
      toast({
        title: "ত্রুটি",
        description: validation.error.errors[0].message,
        variant: "destructive",
      });
      return;
    }

    const order = await checkout(address, phone);
    if (order) {
      setOrderComplete(true);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.button
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>পিছনে যান</span>
          </motion.button>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="order-2 lg:order-1"
            >
              <h2 className="text-2xl font-display font-bold text-foreground mb-6">
                অর্ডার সামারি
              </h2>

              <div className="bg-card border border-border rounded-xl p-4 space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted">
                      {item.product?.image_url ? (
                        <img
                          src={item.product.image_url}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xl">
                          ✨
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground line-clamp-1">
                        {item.product?.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        ৳{Number(item.product?.price || 0).toFixed(0)} × {item.quantity}
                      </p>
                    </div>
                    <p className="font-medium text-foreground">
                      ৳{(Number(item.product?.price || 0) * item.quantity).toFixed(0)}
                    </p>
                  </div>
                ))}

                <div className="border-t border-border pt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>মোট</span>
                    <span className="text-accent">৳{totalPrice.toFixed(0)}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Checkout Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="order-1 lg:order-2"
            >
              <h2 className="text-2xl font-display font-bold text-foreground mb-6">
                ডেলিভারি তথ্য
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="phone">ফোন নম্বর</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="01XXXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">সম্পূর্ণ ঠিকানা</Label>
                  <Textarea
                    id="address"
                    placeholder="বাড়ি নম্বর, রাস্তা, এলাকা, শহর..."
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    rows={4}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full gap-2"
                  disabled={loading}
                >
                  {loading ? (
                    "প্রসেসিং..."
                  ) : (
                    <>
                      <ShoppingBag className="w-5 h-5" />
                      অর্ডার কনফার্ম করুন - ৳{totalPrice.toFixed(0)}
                    </>
                  )}
                </Button>

                <p className="text-sm text-muted-foreground text-center">
                  ক্যাশ অন ডেলিভারি - ডেলিভারির সময় টাকা দিন
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Checkout;
