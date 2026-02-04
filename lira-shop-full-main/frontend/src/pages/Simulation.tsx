import { useState } from "react";
import { Play, Download, ChevronDown, MessageSquare, DollarSign, Zap, Clock } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

interface SimulationResult {
  totalQueries: number;
  totalCost: number;
  avgResponseTime: number;
  tokensUsed: number;
}

const mockResult: SimulationResult = {
  totalQueries: 500,
  totalCost: 1245,
  avgResponseTime: 1.3,
  tokensUsed: 245000,
};

const sampleConversations = [
  {
    id: 1,
    customer: "গ্রাহক ক",
    messages: [
      { role: "user", content: "তৈলাক্ত ত্বকের জন্য আপনার কাছে কী প্রোডাক্ট আছে?" },
      { role: "ai", content: "দারুণ প্রশ্ন! তৈলাক্ত ত্বকের জন্য, আমি আমাদের ম্যাট কন্ট্রোল ময়েশ্চারাইজার এবং অয়েল-ফ্রি ক্লিনজার সুপারিশ করি..." },
    ],
  },
  {
    id: 2,
    customer: "গ্রাহক খ",
    messages: [
      { role: "user", content: "ভিটামিন সি সিরাম কি সংবেদনশীল ত্বকের জন্য নিরাপদ?" },
      { role: "ai", content: "হ্যাঁ! আমাদের ভিটামিন সি সিরাম একটি মৃদু, স্থিতিশীল ভিটামিন সি দিয়ে তৈরি..." },
    ],
  },
];

const Simulation = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hasResults, setHasResults] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>(["summary"]);
  const [numCustomers, setNumCustomers] = useState(100);
  const [queriesPerCustomer, setQueriesPerCustomer] = useState(5);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  const runSimulation = async () => {
    setIsRunning(true);
    setProgress(0);
    setHasResults(false);

    // Simulate progress
    for (let i = 0; i <= 100; i += 2) {
      await new Promise((resolve) => setTimeout(resolve, 50));
      setProgress(i);
    }

    setIsRunning(false);
    setHasResults(true);
    setExpandedSections(["summary"]);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="font-display text-display-lg text-foreground">খরচ সিমুলেশন</h1>
          <p className="text-muted-foreground mt-1">বিভিন্ন ব্যবহারের পরিস্থিতির জন্য API খরচ অনুমান করুন</p>
        </div>

        {/* Configuration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-xl p-6 shadow-card mb-6"
        >
          <h2 className="font-display text-lg font-semibold mb-4">সিমুলেশন প্যারামিটার</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-body-sm font-medium text-foreground mb-2">
                গ্রাহক সংখ্যা
              </label>
              <input
                type="number"
                value={numCustomers}
                onChange={(e) => setNumCustomers(Number(e.target.value))}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-accent"
                min={1}
                max={1000}
              />
            </div>
            <div>
              <label className="block text-body-sm font-medium text-foreground mb-2">
                প্রতি গ্রাহকে কোয়েরি
              </label>
              <input
                type="number"
                value={queriesPerCustomer}
                onChange={(e) => setQueriesPerCustomer(Number(e.target.value))}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-accent"
                min={1}
                max={50}
              />
            </div>
          </div>

          <Button onClick={runSimulation} disabled={isRunning} variant="default" size="lg">
            <Play className="w-4 h-4 mr-2" />
            {isRunning ? "সিমুলেশন চলছে..." : "সিমুলেশন চালান"}
          </Button>
        </motion.div>

        {/* Progress Bar */}
        <AnimatePresence>
          {isRunning && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6"
            >
              <div className="bg-card border border-border rounded-xl p-6 shadow-card">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-body-sm font-medium">সিমুলেশন চলছে...</span>
                  <span className="text-body-sm text-muted-foreground">{progress}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full gradient-accent"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results */}
        <AnimatePresence>
          {hasResults && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {/* Executive Summary */}
              <div className="bg-card border border-border rounded-xl shadow-card overflow-hidden">
                <button
                  onClick={() => toggleSection("summary")}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                >
                  <h3 className="font-display text-lg font-semibold">নির্বাহী সারাংশ</h3>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${expandedSections.includes("summary") ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {expandedSections.includes("summary") && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="bg-primary rounded-xl p-4">
                          <MessageSquare className="w-5 h-5 text-accent mb-2" />
                          <p className="text-2xl font-semibold">{mockResult.totalQueries}</p>
                          <p className="text-body-sm text-muted-foreground">মোট কোয়েরি</p>
                        </div>
                        <div className="bg-primary rounded-xl p-4">
                          <DollarSign className="w-5 h-5 text-accent mb-2" />
                          <p className="text-2xl font-semibold">৳{mockResult.totalCost}</p>
                          <p className="text-body-sm text-muted-foreground">মোট খরচ</p>
                        </div>
                        <div className="bg-primary rounded-xl p-4">
                          <Clock className="w-5 h-5 text-accent mb-2" />
                          <p className="text-2xl font-semibold">{mockResult.avgResponseTime} সে</p>
                          <p className="text-body-sm text-muted-foreground">গড় রেসপন্স</p>
                        </div>
                        <div className="bg-primary rounded-xl p-4">
                          <Zap className="w-5 h-5 text-accent mb-2" />
                          <p className="text-2xl font-semibold">{(mockResult.tokensUsed / 1000).toFixed(0)}K</p>
                          <p className="text-body-sm text-muted-foreground">ব্যবহৃত টোকেন</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Sample Conversations */}
              <div className="bg-card border border-border rounded-xl shadow-card overflow-hidden">
                <button
                  onClick={() => toggleSection("conversations")}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
                >
                  <h3 className="font-display text-lg font-semibold">নমুনা কথোপকথন</h3>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${expandedSections.includes("conversations") ? "rotate-180" : ""}`}
                  />
                </button>
                <AnimatePresence>
                  {expandedSections.includes("conversations") && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 space-y-4">
                        {sampleConversations.map((conv) => (
                          <div key={conv.id} className="bg-muted/50 rounded-lg p-4">
                            <p className="text-body-sm font-medium text-accent mb-3">{conv.customer}</p>
                            <div className="space-y-2">
                              {conv.messages.map((msg, idx) => (
                                <div
                                  key={idx}
                                  className={`text-body-sm ${msg.role === "user" ? "text-foreground" : "text-muted-foreground"}`}
                                >
                                  <span className="font-medium">{msg.role === "user" ? "ব্যবহারকারী:" : "AI:"}</span>{" "}
                                  {msg.content}
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Download Button */}
              <div className="flex justify-center pt-4">
                <Button variant="default" size="lg">
                  <Download className="w-4 h-4 mr-2" />
                  সম্পূর্ণ রিপোর্ট ডাউনলোড করুন (PDF)
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty State */}
        {!hasResults && !isRunning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-16 h-16 rounded-full bg-primary mx-auto mb-4 flex items-center justify-center">
              <Play className="w-8 h-8 text-accent" />
            </div>
            <p className="text-muted-foreground">ফলাফল দেখতে কনফিগার করুন এবং সিমুলেশন চালান</p>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default Simulation;
