import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export const ChatInput = ({ onSend, disabled }: ChatInputProps) => {
  const [message, setMessage] = useState("");
  const maxLength = 500;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSend(message.trim());
      setMessage("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className="flex items-end gap-3 p-4 bg-card border border-border rounded-2xl shadow-card">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value.slice(0, maxLength))}
          onKeyDown={handleKeyDown}
          placeholder="আমাদের প্রোডাক্ট সম্পর্কে কিছু জিজ্ঞেস করুন..."
          disabled={disabled}
          rows={1}
          className="flex-1 bg-transparent resize-none outline-none text-body placeholder:text-muted-foreground min-h-[24px] max-h-[120px]"
          style={{ height: "auto" }}
        />
        <Button
          type="submit"
          variant="chat"
          size="icon"
          disabled={!message.trim() || disabled}
          className="flex-shrink-0"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
      
      {/* Character counter */}
      {message.length > 0 && (
        <span className="absolute -bottom-5 right-2 text-xs text-muted-foreground">
          {message.length}/{maxLength}
        </span>
      )}
    </form>
  );
};
