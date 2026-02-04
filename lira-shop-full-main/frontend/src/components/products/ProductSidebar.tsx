import { useState, useEffect } from "react";
import { ChevronDown, Filter, X } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { Skeleton } from "@/components/ui/skeleton";

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  image_url: string | null;
}

interface ProductSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProductSidebar = ({ isOpen, onClose }: ProductSidebarProps) => {
  const [showFilters, setShowFilters] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from("products")
        .select("id, name, brand, price, image_url")
        .limit(6);

      if (!error && data) {
        setProducts(data);
      }
      setLoading(false);
    };

    fetchProducts();
  }, []);

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: isOpen ? 0 : "100%",
        }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed lg:relative right-0 top-0 h-full w-80 bg-background border-l border-border z-50 lg:z-auto lg:translate-x-0 flex flex-col"
      >
        {/* Header */}
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold">আপনার জন্য প্রস্তাবিত</h3>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="lg:hidden"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Filters */}
        <div className="p-4 border-b border-border">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 text-body-sm text-muted-foreground hover:text-foreground transition-colors w-full"
          >
            <Filter className="w-4 h-4" />
            <span>ফিল্টার</span>
            <ChevronDown className={`w-4 h-4 ml-auto transition-transform ${showFilters ? "rotate-180" : ""}`} />
          </button>

          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-3 space-y-3">
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">ব্র্যান্ড</label>
                    <select className="w-full mt-1 px-3 py-2 text-body-sm bg-background border border-border rounded-lg">
                      <option>সব ব্র্যান্ড</option>
                      <option>লিরা এসেনশিয়ালস</option>
                      <option>লিরা ন্যাচারালস</option>
                      <option>লিরা প্রো</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground">মূল্য সীমা</label>
                    <select className="w-full mt-1 px-3 py-2 text-body-sm bg-background border border-border rounded-lg">
                      <option>সব মূল্য</option>
                      <option>৳৩০০০ এর নিচে</option>
                      <option>৳৩০০০ - ৳৫০০০</option>
                      <option>৳৫০০০ এর উপরে</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Products */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid gap-4">
            {loading ? (
              [...Array(4)].map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="aspect-square rounded-lg" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              ))
            ) : (
              products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  brand={product.brand}
                  price={product.price}
                  image={product.image_url || undefined}
                  index={index}
                />
              ))
            )}
          </div>
        </div>
      </motion.aside>
    </>
  );
};
