import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: LucideIcon;
  index?: number;
}

export const MetricCard = ({ title, value, change, icon: Icon, index = 0 }: MetricCardProps) => {
  const isPositive = change && change > 0;
  const isNegative = change && change < 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-soft transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
          <Icon className="w-5 h-5 text-accent" />
        </div>
        {change !== undefined && (
          <span
            className={cn(
              "flex items-center gap-1 text-body-sm font-medium",
              isPositive && "text-success-foreground",
              isNegative && "text-destructive"
            )}
          >
            {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            {Math.abs(change)}%
          </span>
        )}
      </div>
      <h3 className="text-2xl font-semibold text-foreground mb-1">{value}</h3>
      <p className="text-body-sm text-muted-foreground">{title}</p>
    </motion.div>
  );
};
