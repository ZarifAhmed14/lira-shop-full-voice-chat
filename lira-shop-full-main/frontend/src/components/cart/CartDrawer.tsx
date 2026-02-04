import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerFooter } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthClick: () => void;
}

export const CartDrawer = ({ isOpen, onClose, onAuthClick }: CartDrawerProps) => {
  const { items, loading, removeFromCart, updateQuantity, totalPrice } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return (
      <Drawer open={isOpen} onOpenChange={onClose}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle className="font-display text-xl">আপনার কার্ট</DrawerTitle>
          </DrawerHeader>
          <div className="p-6 text-center">
            <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">কার্ট দেখতে লগইন করুন</p>
            <Button onClick={onAuthClick}>লগইন করুন</Button>
          </div>
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Drawer open={isOpen} onOpenChange={onClose}>
      <DrawerContent className="max-h-[85vh]">
        <DrawerHeader>
          <DrawerTitle className="font-display text-xl">
            আপনার কার্ট ({items.length} আইটেম)
          </DrawerTitle>
        </DrawerHeader>

        <div className="flex-1 overflow-y-auto px-4">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">আপনার কার্ট খালি</p>
            </div>
          ) : (
            <AnimatePresence>
              <div className="space-y-4">
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="flex gap-4 p-3 bg-muted/50 rounded-xl"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-primary/10">
                      {item.product?.image_url ? (
                        <img
                          src={item.product.image_url}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl">
                          ✨
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm line-clamp-1">
                        {item.product?.name}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {item.product?.brand}
                      </p>
                      <p className="text-sm font-semibold text-accent mt-1">
                        ৳{Number(item.product?.price || 0).toFixed(0)}
                      </p>
                    </div>

                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => removeFromCart(item.product_id)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="flex items-center gap-2 bg-background rounded-lg p-1">
                        <button
                          onClick={() =>
                            updateQuantity(item.product_id, item.quantity - 1)
                          }
                          className="w-6 h-6 flex items-center justify-center rounded hover:bg-muted transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product_id, item.quantity + 1)
                          }
                          className="w-6 h-6 flex items-center justify-center rounded hover:bg-muted transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>
          )}
        </div>

        {items.length > 0 && (
          <DrawerFooter className="border-t border-border">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-medium">মোট:</span>
              <span className="text-2xl font-bold text-accent">
                ৳{totalPrice.toFixed(0)}
              </span>
            </div>
            <Button 
              size="lg" 
              className="w-full gap-2"
              onClick={() => {
                onClose();
                navigate("/checkout");
              }}
            >
              <ShoppingBag className="w-5 h-5" />
              চেকআউট করুন
            </Button>
          </DrawerFooter>
        )}
      </DrawerContent>
    </Drawer>
  );
};
