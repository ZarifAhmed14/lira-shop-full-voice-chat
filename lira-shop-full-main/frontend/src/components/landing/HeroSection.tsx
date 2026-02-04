import { motion } from "framer-motion";
import { Sparkles, MessageCircle, Leaf, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-cosmetics.jpg";

const features = [
  { icon: MessageCircle, title: "তাৎক্ষণিক উত্তর", description: "২৪/৭ সাহায্য পান" },
  { icon: Leaf, title: "প্রোডাক্ট বিশেষজ্ঞতা", description: "উপাদান ও সুবিধা" },
  { icon: Wand2, title: "ব্যক্তিগত টিপস", description: "আপনার জন্য তৈরি" },
];

export const HeroSection = () => {
  return (
    <section className="min-h-[calc(100vh-4rem)] gradient-hero flex items-center relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Luxury cosmetics"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/50 text-accent text-body-sm font-medium mb-8">
              <Sparkles className="w-4 h-4" />
              আপনার ব্যক্তিগত বিউটি কনসালট্যান্ট
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-display-xl md:text-5xl lg:text-6xl text-foreground mb-6 leading-tight"
          >
            আপনার ব্যক্তিগত{" "}
            <span className="text-accent">বিউটি এক্সপার্ট</span> এর সাথে পরিচিত হন
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-body-lg text-muted-foreground mb-10 max-w-xl mx-auto"
          >
            আমাদের প্রোডাক্ট, উপাদান এবং আপনার জন্য তৈরি সুপারিশ সম্পর্কে তাৎক্ষণিক উত্তর পান।
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button asChild variant="hero" size="xl">
              <Link to="/chat">
                আপনার বিউটি জার্নি শুরু করুন
                <Sparkles className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  className="flex flex-col items-center p-6 rounded-2xl bg-card/80 border border-border backdrop-blur-sm hover:shadow-soft transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-body-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};