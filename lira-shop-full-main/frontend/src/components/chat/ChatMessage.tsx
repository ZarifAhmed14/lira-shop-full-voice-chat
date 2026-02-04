import { motion } from "framer-motion";
import { Sparkles, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatMessageProps {
  message: string;
  isUser: boolean;
  timestamp?: string;
}

export const ChatMessage = ({ message, isUser, timestamp }: ChatMessageProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: isUser ? 20 : -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={cn(
        "flex gap-3 group",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          "flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center",
          isUser ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground"
        )}
      >
        {isUser ? (
          <User className="w-4 h-4" />
        ) : (
          <Sparkles className="w-4 h-4" />
        )}
      </div>

      {/* Message Bubble */}
      <div
        className={cn(
          "max-w-[75%] px-4 py-3 rounded-2xl relative",
          isUser
            ? "bg-chat-user text-chat-user-foreground rounded-tr-sm"
            : "bg-chat-ai text-chat-ai-foreground shadow-card rounded-tl-sm border border-border"
        )}
      >
        <p className="text-body-sm leading-relaxed whitespace-pre-wrap">{message}</p>
        
        {/* Timestamp on hover */}
        {timestamp && (
          <span className="absolute -bottom-5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-xs text-muted-foreground">
            {timestamp}
          </span>
        )}
      </div>
    </motion.div>
  );
};
