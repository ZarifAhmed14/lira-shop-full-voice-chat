import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/layout/Header";
import { useProducts } from "@/hooks/useProducts";
import { ProductCard } from "@/components/products/ProductCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Filter, Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useSearchParams } from "react-router-dom";

const categories = [
  { id: "", label: "সব", labelEn: "All" },
  { id: "সিরাম", label: "সিরাম", labelEn: "Serum" },
  { id: "ময়েশ্চারাইজার", label: "ময়েশ্চারাইজার", labelEn: "Moisturizer" },
  { id: "মিস্ট", label: "মিস্ট", labelEn: "Mist" },
  { id: "টোনার", label: "টোনার", labelEn: "Toner" },
  { id: "ক্লিনজার", label: "ক্লিনজার", labelEn: "Cleanser" },
  { id: "সানস্ক্রিন", label: "সানস্ক্রিন", labelEn: "Sunscreen" },
  { id: "ক্রিম", label: "ক্রিম", labelEn: "Cream" },
];

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const { products, loading } = useProducts(selectedCategory || undefined);

  // Filter products based on search query
  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) return products;
    
    const query = searchQuery.toLowerCase();
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.name_en.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
    );
  }, [products, searchQuery]);

  const handleHeaderSearch = (query: string) => {
    setSearchQuery(query);
    setSearchParams(query ? { search: query } : {});
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onSearch={handleHeaderSearch} showSearch />

      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
              আমাদের প্রোডাক্ট
            </h1>
            <p className="text-sm text-muted-foreground">
              Our Products
            </p>
          </motion.div>

          {/* Search Bar in Page */}
          <div className="mb-6">
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="প্রোডাক্ট খুঁজুন... / Search..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (!e.target.value) {
                    setSearchParams({});
                  }
                }}
                className="pl-10 pr-10"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
            <Filter className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex flex-col items-center px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                <span>{cat.label}</span>
                <span className="text-[9px] opacity-70">{cat.labelEn}</span>
              </button>
            ))}
          </div>

          {/* Search Results Info */}
          {searchQuery && (
            <div className="mb-4 text-sm text-muted-foreground">
              "{searchQuery}" এর জন্য {filteredProducts.length}টি ফলাফল পাওয়া গেছে
            </div>
          )}

          {/* Products Grid */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <Skeleton className="aspect-square rounded-xl" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                  <Skeleton className="h-4 w-1/3" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <Search className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground mb-2">কোনো প্রোডাক্ট পাওয়া যায়নি</p>
              <p className="text-sm text-muted-foreground">No products found</p>
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="mt-4 text-accent hover:underline text-sm"
                >
                  সার্চ মুছুন
                </button>
              )}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
            >
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  brand={product.brand}
                  price={product.price}
                  image={product.image_url || undefined}
                  index={index}
                />
              ))}
            </motion.div>
          )}

          <div className="text-center mt-8 text-muted-foreground text-sm">
            মোট {filteredProducts.length}টি প্রোডাক্ট | Total {filteredProducts.length} products
          </div>
        </div>
      </main>
    </div>
  );
};

export default Products;
