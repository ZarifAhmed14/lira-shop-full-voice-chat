import { motion } from "framer-motion";

interface SuggestionChipsProps {
  suggestions: string[];
  onSelect: (suggestion: string) => void;
}

export const SuggestionChips = ({ suggestions, onSelect }: SuggestionChipsProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {suggestions.map((suggestion, index) => (
        <motion.button
          key={suggestion}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05, duration: 0.2 }}
          onClick={() => onSelect(suggestion)}
          className="px-3 py-1.5 text-body-sm bg-primary hover:bg-secondary text-primary-foreground rounded-full border border-border transition-all duration-200 hover:-translate-y-0.5"
        >
          {suggestion}
        </motion.button>
      ))}
    </div>
  );
};
