import { MessageSquare, Users, Clock, DollarSign, Download } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { MetricCard } from "@/components/admin/MetricCard";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

const metrics = [
  { title: "আজকের মোট কোয়েরি", value: "১,২৮৪", change: 12, icon: MessageSquare },
  { title: "সক্রিয় সেশন", value: "৪৭", change: 8, icon: Users },
  { title: "গড় রেসপন্স টাইম", value: "১.২ সে", change: -5, icon: Clock },
  { title: "আজকের খরচ", value: "৳২,৪৫০", change: 15, icon: DollarSign },
];

const tokenUsageData = [
  { time: "9AM", tokens: 4500 },
  { time: "10AM", tokens: 6200 },
  { time: "11AM", tokens: 8100 },
  { time: "12PM", tokens: 9500 },
  { time: "1PM", tokens: 7800 },
  { time: "2PM", tokens: 10200 },
  { time: "3PM", tokens: 8900 },
];

const costBreakdownData = [
  { name: "GPT-4", value: 45, color: "#B76E79" },
  { name: "Embeddings", value: 30, color: "#E8B4BC" },
  { name: "Storage", value: 25, color: "#F8E8EE" },
];

const topicsData = [
  { topic: "প্রোডাক্ট তথ্য", count: 320 },
  { topic: "স্কিনকেয়ার পরামর্শ", count: 280 },
  { topic: "মূল্য", count: 190 },
  { topic: "উপাদান", count: 150 },
  { topic: "অর্ডার", count: 90 },
];

const recentConversations = [
  { time: "৩:৪২ PM", customerId: "USR-8473", query: "গ্লো সিরামে কী আছে?", tokens: 245, cost: "৳৪০" },
  { time: "৩:৩৮ PM", customerId: "USR-2891", query: "শুষ্ক ত্বকের জন্য প্রোডাক্ট সুপারিশ", tokens: 389, cost: "৳৬০" },
  { time: "৩:৩৫ PM", customerId: "USR-7612", query: "রোজ ক্রিম কি গর্ভাবস্থায় নিরাপদ?", tokens: 312, cost: "৳৫০" },
  { time: "৩:৩১ PM", customerId: "USR-4456", query: "৳৩০০০ এর নিচে প্রোডাক্ট", tokens: 278, cost: "৳৪০" },
  { time: "৩:২৮ PM", customerId: "USR-9034", query: "ভিটামিন সি সিরাম কীভাবে ব্যবহার করবো?", tokens: 421, cost: "৳৭০" },
];

const Admin = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-display-lg text-foreground">পারফরম্যান্স ড্যাশবোর্ড</h1>
            <p className="text-muted-foreground mt-1">রিয়েল-টাইম অ্যানালিটিক্স এবং ইনসাইটস</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              CSV এক্সপোর্ট
            </Button>
            <Button variant="soft" size="sm">
              <Download className="w-4 h-4 mr-2" />
              PDF এক্সপোর্ট
            </Button>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {metrics.map((metric, index) => (
            <MetricCard key={metric.title} {...metric} index={index} />
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Token Usage Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 bg-card border border-border rounded-xl p-6 shadow-card"
          >
            <h3 className="font-display text-lg font-semibold mb-4">সময় অনুযায়ী টোকেন ব্যবহার</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={tokenUsageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="tokens"
                  stroke="hsl(352, 29%, 59%)"
                  strokeWidth={2}
                  dot={{ fill: "hsl(352, 29%, 59%)", strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Cost Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-card border border-border rounded-xl p-6 shadow-card"
          >
            <h3 className="font-display text-lg font-semibold mb-4">খরচ বিশ্লেষণ</h3>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={costBreakdownData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {costBreakdownData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-2">
              {costBreakdownData.map((item) => (
                <div key={item.name} className="flex items-center gap-2 text-body-sm">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Topics and Table */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Topics Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-card border border-border rounded-xl p-6 shadow-card"
          >
            <h3 className="font-display text-lg font-semibold mb-4">কোয়েরি টপিক</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={topicsData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis
                  dataKey="topic"
                  type="category"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={11}
                  width={90}
                />
                <Tooltip />
                <Bar dataKey="count" fill="hsl(352, 29%, 59%)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Recent Conversations Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="lg:col-span-2 bg-card border border-border rounded-xl p-6 shadow-card"
          >
            <h3 className="font-display text-lg font-semibold mb-4">সাম্প্রতিক কথোপকথন</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-body-sm">
                <thead>
                  <tr className="text-left text-muted-foreground border-b border-border">
                    <th className="pb-3 font-medium">সময়</th>
                    <th className="pb-3 font-medium">গ্রাহক আইডি</th>
                    <th className="pb-3 font-medium">কোয়েরি</th>
                    <th className="pb-3 font-medium text-right">টোকেন</th>
                    <th className="pb-3 font-medium text-right">খরচ</th>
                  </tr>
                </thead>
                <tbody>
                  {recentConversations.map((conv, index) => (
                    <tr
                      key={index}
                      className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors"
                    >
                      <td className="py-3 text-muted-foreground">{conv.time}</td>
                      <td className="py-3 font-mono text-xs">{conv.customerId}</td>
                      <td className="py-3 max-w-[200px] truncate">{conv.query}</td>
                      <td className="py-3 text-right">{conv.tokens}</td>
                      <td className="py-3 text-right text-accent font-medium">{conv.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Admin;
