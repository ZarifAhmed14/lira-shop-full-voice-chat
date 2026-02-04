import { HeroSection } from "@/components/landing/HeroSection";
import { Header } from "@/components/layout/Header";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      
      {/* Footer */}
      <footer className="border-t border-border py-8 bg-card">
        <div className="container mx-auto px-4 text-center">
          <p className="text-body-sm text-muted-foreground">
            © ২০২৪ লিরা কসমেটিকস। আপনার বিশ্বস্ত বিউটি পার্টনার।
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
