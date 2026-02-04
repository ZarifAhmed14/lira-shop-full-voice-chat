import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { useOrders } from "@/hooks/useOrders";
import { useAuth } from "@/hooks/useAuth";
import { Package, Clock, Truck, CheckCircle, XCircle, ChevronDown, ChevronUp, ShoppingBag } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const statusConfig: Record<string, { label: string; icon: typeof Package; color: string }> = {
  pending: { label: "অপেক্ষমাণ", icon: Clock, color: "text-yellow-500" },
  processing: { label: "প্রক্রিয়াধীন", icon: Package, color: "text-blue-500" },
  shipped: { label: "শিপড", icon: Truck, color: "text-purple-500" },
  delivered: { label: "ডেলিভার্ড", icon: CheckCircle, color: "text-green-500" },
  cancelled: { label: "বাতিল", icon: XCircle, color: "text-red-500" },
};

const OrderHistory = () => {
  const { orders, loading } = useOrders();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center h-[calc(100vh-80px)]">
          <div className="text-center">
            <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-2xl font-display text-foreground mb-2">লগইন করুন</h2>
            <p className="text-muted-foreground mb-4">অর্ডার হিস্ট্রি দেখতে লগইন করুন</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
              আমার অর্ডার
            </h1>
            <p className="text-muted-foreground">আপনার সব অর্ডারের তালিকা</p>
          </motion.div>

          {loading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="h-32 rounded-xl" />
              ))}
            </div>
          ) : orders.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-medium text-foreground mb-2">কোনো অর্ডার নেই</h3>
              <p className="text-muted-foreground mb-6">এখনো কোনো অর্ডার করা হয়নি</p>
              <Button onClick={() => navigate("/products")}>
                প্রোডাক্ট দেখুন
              </Button>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {orders.map((order, index) => {
                const status = statusConfig[order.status] || statusConfig.pending;
                const StatusIcon = status.icon;
                const isExpanded = expandedOrder === order.id;

                return (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-card border border-border rounded-xl overflow-hidden"
                  >
                    {/* Order Header */}
                    <div
                      className="p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                      onClick={() => setExpandedOrder(isExpanded ? null : order.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg bg-muted ${status.color}`}>
                            <StatusIcon className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">
                              অর্ডার #{order.id.slice(0, 8).toUpperCase()}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {new Date(order.created_at).toLocaleDateString("bn-BD", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              })}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <p className="font-bold text-accent">
                              ৳{Number(order.total_amount).toFixed(0)}
                            </p>
                            <p className={`text-sm font-medium ${status.color}`}>
                              {status.label}
                            </p>
                          </div>
                          {isExpanded ? (
                            <ChevronUp className="w-5 h-5 text-muted-foreground" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-muted-foreground" />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Order Items (Expanded) */}
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        className="border-t border-border"
                      >
                        <div className="p-4 space-y-3">
                          {order.order_items?.map((item) => (
                            <div
                              key={item.id}
                              className="flex items-center justify-between py-2"
                            >
                              <div>
                                <p className="font-medium text-foreground">
                                  {item.product_name}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  ৳{Number(item.product_price).toFixed(0)} × {item.quantity}
                                </p>
                              </div>
                              <p className="font-medium text-foreground">
                                ৳{(Number(item.product_price) * item.quantity).toFixed(0)}
                              </p>
                            </div>
                          ))}

                          {order.shipping_address && (
                            <div className="pt-3 border-t border-border">
                              <p className="text-sm text-muted-foreground">
                                <span className="font-medium">ঠিকানা:</span> {order.shipping_address}
                              </p>
                              {order.phone && (
                                <p className="text-sm text-muted-foreground">
                                  <span className="font-medium">ফোন:</span> {order.phone}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default OrderHistory;
