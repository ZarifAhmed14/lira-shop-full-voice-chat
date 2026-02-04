import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "@/hooks/use-toast";
import { z } from "zod";

const authSchema = z.object({
  email: z.string().trim().min(1, { message: "অনুগ্রহ করে নাম বা ইমেইল দিন" }).max(255),
  password: z.string().optional(),
});

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = authSchema.safeParse({ email, password });
    if (!validation.success) {
      toast({
        title: "ত্রুটি",
        description: validation.error.errors[0].message,
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    // Special Admin Bypass
    if (email.toLowerCase() === "admin") {
      localStorage.setItem("admin_token", "admin-session-token");
      toast({
        title: "স্বাগতম!",
        description: "অ্যাডমিন ড্যাশবোর্ডে প্রবেশ করা হচ্ছে...",
      });
      onClose();
      navigate("/admin/dashboard");
      setLoading(false);
      return;
    }

    const { error } = isLogin
      ? await signIn(email, password)
      : await signUp(email, password);

    setLoading(false);

    if (error) {
      toast({
        title: "ত্রুটি",
        description: isLogin ? "লগইন করতে সমস্যা হয়েছে" : "অ্যাকাউন্ট তৈরি করতে সমস্যা হয়েছে",
        variant: "destructive",
      });
    } else {
      toast({
        title: "সফল!",
        description: isLogin ? "লগইন সফল হয়েছে" : "অ্যাকাউন্ট তৈরি হয়েছে",
      });
      onClose();
      setEmail("");
      setPassword("");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center font-display text-2xl">
            {isLogin ? "লগইন করুন" : "অ্যাকাউন্ট তৈরি করুন"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="email">নাম / ইমেইল</Label>
            <Input
              id="email"
              type="text"
              placeholder="Name or Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">পাসওয়ার্ড</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "অপেক্ষা করুন..." : isLogin ? "লগইন" : "অ্যাকাউন্ট তৈরি করুন"}
          </Button>
        </form>

        <div className="text-center mt-4">
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {isLogin ? "অ্যাকাউন্ট নেই? নতুন তৈরি করুন" : "অ্যাকাউন্ট আছে? লগইন করুন"}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
