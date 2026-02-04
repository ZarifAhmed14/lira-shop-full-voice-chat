import { Sparkles } from "lucide-react";

export const TypingIndicator = () => {
  return (
    <div className="flex gap-3">
      <div className="flex-shrink-0 w-9 h-9 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center">
        <Sparkles className="w-4 h-4" />
      </div>
      <div className="bg-card border border-border rounded-2xl rounded-tl-sm px-4 py-3 shadow-card">
        <div className="flex gap-1.5 items-center">
          <span className="w-2 h-2 rounded-full bg-accent animate-typing" style={{ animationDelay: "0ms" }} />
          <span className="w-2 h-2 rounded-full bg-accent animate-typing" style={{ animationDelay: "150ms" }} />
          <span className="w-2 h-2 rounded-full bg-accent animate-typing" style={{ animationDelay: "300ms" }} />
        </div>
      </div>
    </div>
  );
};
