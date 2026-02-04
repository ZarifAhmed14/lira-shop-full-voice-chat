import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ProductCardProps {
  id: string;
  name: string;
  brand: string;
  price: number;
  image?: string;
  index?: number;
}

export const ProductCard = ({ id, name, brand, price, image, index = 0 }: ProductCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product/${id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      onClick={handleClick}
      className="group bg-card border border-border rounded-xl p-4 hover:shadow-soft transition-all duration-200 cursor-pointer"
    >
      {/* Product Image */}
      <div className="aspect-square rounded-lg bg-primary mb-3 overflow-hidden">
        {image ? (
          <img src={image} alt={name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            <span className="text-3xl">✨</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-1">
        <h4 className="font-medium text-body-sm text-foreground line-clamp-1 group-hover:text-accent transition-colors">
          {name}
        </h4>
        <p className="text-xs text-muted-foreground">{brand}</p>
        <div className="flex items-center justify-between pt-1">
          <span className="font-semibold text-accent">৳{price.toFixed(0)}</span>
          <span className="text-xs text-muted-foreground flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            বিস্তারিত <ExternalLink className="w-3 h-3" />
          </span>
        </div>
      </div>
    </motion.div>
  );
};
