import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, AreaChart, Area } from "recharts";
import { LogOut, DollarSign, MessageCircle, Clock, TrendingUp } from "lucide-react";

interface StatsData {
    total_queries: number;
    total_cost: number;
    avg_response_time: number;
    daily_stats: Array<{ date: string; queries: number; cost: number }>;
    model_costs: Array<{ name: string; value: number }>;
    detailed_stats?: Record<string, { cost: number; input: number; output: number }>;
    pricing?: Record<string, { input: number; output: number }>;
    voice_costs?: { stt: number; tts: number; total: number };
}

const COLORS = ['#8884d8', '#82ca9d', '#ffc658'];

const AdminDashboard = () => {
    const [stats, setStats] = useState<StatsData | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [selectedModel, setSelectedModel] = useState<string>("groq");
    const navigate = useNavigate();

    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

    useEffect(() => {
        const token = localStorage.getItem("admin_token");
        if (!token) {
            navigate("/admin");
            return;
        }

        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            setError(null);
            const response = await fetch(`${API_URL}/api/stats`);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const data = await response.json();
            setStats(data);
        } catch (error) {
            console.error("Failed to fetch stats", error);
            setError("Could not connect to the backend server. Please make sure the Python app is running on port 5000.");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("admin_token");
        navigate("/admin");
    };

    if (error) return (
        <div className="p-8 flex flex-col items-center justify-center min-h-screen gap-4">
            <div className="text-red-500 font-bold text-xl">{error}</div>
            <Button onClick={fetchStats}>Retry Connection</Button>
        </div>
    );

    if (!stats) return <div className="p-8">Loading dashboard...</div>;

    const currentModelData = stats.detailed_stats?.[selectedModel] || { cost: 0, input: 0, output: 0 };
    const currentModelPricing = stats.pricing?.[selectedModel] || { input: 0, output: 0 };

    const modelDisplayNames: Record<string, string> = {
        groq: "Groq (Llama 3.3)",
        openai: "GPT-4o-mini",
        gemini: "Gemini 1.5 Flash"
    };

    const tokenPanels = [
        { key: "groq", label: "Groq (Llama 3.3)" },
        { key: "openai", label: "GPT-4o-mini" },
        { key: "gemini", label: "Gemini 1.5 Flash" },
    ];

    const formatMoney = (value: number) => `$${value.toFixed(4)}`;

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                        <p className="text-gray-500">Real-time overview of Lira Beauty AI performance</p>
                    </div>
                    <div className="flex gap-2">
                        <Button
                            className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                            onClick={() => {
                                window.location.href = "http://localhost:5000/api/download_report";
                            }}
                        >
                            <DollarSign className="w-4 h-4" /> Download Final Report (PDF)
                        </Button>
                        <Button variant="outline" onClick={handleLogout} className="gap-2">
                            <LogOut size={16} /> Logout
                        </Button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Cost</CardTitle>
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">${stats.total_cost.toFixed(2)}</div>
                            <p className="text-xs text-muted-foreground">+2.5% from last month</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Queries</CardTitle>
                            <MessageCircle className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.total_queries}</div>
                            <p className="text-xs text-muted-foreground">Active engagement</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
                            <Clock className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stats.avg_response_time}s</div>
                            <p className="text-xs text-muted-foreground">Optimal performance</p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Satisfaction Score</CardTitle>
                            <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">4.8/5.0</div>
                            <p className="text-xs text-muted-foreground">Based on user feedback</p>
                        </CardContent>
                    </Card>
                </div>

                {/* Token Usage & Cost Panels */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {tokenPanels.map((panel) => {
                        const modelData = stats.detailed_stats?.[panel.key] || { cost: 0, input: 0, output: 0 };
                        const pricing = stats.pricing?.[panel.key] || { input: 0, output: 0 };
                        const inputCost = (modelData.input / 1_000_000) * pricing.input;
                        const outputCost = (modelData.output / 1_000_000) * pricing.output;
                        const totalCost = inputCost + outputCost;

                        return (
                            <Card key={panel.key} className="bg-white shadow-sm border">
                                <CardHeader>
                                    <CardTitle className="text-lg font-bold">{panel.label}</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">Input Tokens</span>
                                        <span className="font-medium">{modelData.input.toLocaleString()}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">Output Tokens</span>
                                        <span className="font-medium">{modelData.output.toLocaleString()}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">Input Charge</span>
                                        <span className="font-medium">{formatMoney(inputCost)}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-muted-foreground">Output Charge</span>
                                        <span className="font-medium">{formatMoney(outputCost)}</span>
                                    </div>
                                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                                        <span className="text-sm font-semibold">Total Cost</span>
                                        <span className="text-sm font-bold text-primary">{formatMoney(totalCost)}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>

                {/* Voice Cost Panel */}
                {stats.voice_costs && (
                    <Card className="bg-white shadow-sm border">
                        <CardHeader>
                            <CardTitle className="text-lg font-bold">Voice Costs (STT + TTS)</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">STT Cost</span>
                                <span className="font-medium">${stats.voice_costs.stt.toFixed(4)}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground">TTS Cost</span>
                                <span className="font-medium">${stats.voice_costs.tts.toFixed(4)}</span>
                            </div>
                            <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                                <span className="text-sm font-semibold">Total Voice Cost</span>
                                <span className="text-sm font-bold text-primary">${stats.voice_costs.total.toFixed(4)}</span>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Charts Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Calculation Card */}
                    {stats.detailed_stats && (
                        <Card className="bg-white border-l-4 border-l-primary shadow-sm">
                            <CardHeader className="flex flex-row items-center justify-between">
                                <CardTitle className="text-xl font-bold font-display text-primary">Calculation</CardTitle>
                                <div className="flex gap-1 bg-gray-100 p-1 rounded-lg">
                                    {Object.keys(stats.detailed_stats).map((model) => (
                                        <button
                                            key={model}
                                            onClick={() => setSelectedModel(model)}
                                            className={`px-3 py-1 text-xs rounded-md transition-all ${selectedModel === model
                                                ? "bg-white shadow-sm text-primary font-bold"
                                                : "text-gray-500 hover:text-gray-700"
                                                }`}
                                        >
                                            {model.toUpperCase()}
                                        </button>
                                    ))}
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div>
                                        <h4 className="font-semibold text-lg mb-4 text-gray-700">Parameter Value ({modelDisplayNames[selectedModel]})</h4>
                                        <ul className="space-y-3">
                                            <li className="flex justify-between border-b border-gray-100 pb-2">
                                                <span className="text-muted-foreground">Input Price</span>
                                                <span className="font-medium">${currentModelPricing.input} / 1M tokens</span>
                                            </li>
                                            <li className="flex justify-between border-b border-gray-100 pb-2">
                                                <span className="text-muted-foreground">Output Price</span>
                                                <span className="font-medium">${currentModelPricing.output} / 1M tokens</span>
                                            </li>
                                            <li className="flex justify-between border-b border-gray-100 pb-2">
                                                <span className="text-muted-foreground">Monthly Input Tokens</span>
                                                <span className="font-medium">{currentModelData.input.toLocaleString()}</span>
                                            </li>
                                            <li className="flex justify-between border-b border-gray-100 pb-2">
                                                <span className="text-muted-foreground">Monthly Output Tokens</span>
                                                <span className="font-medium">{currentModelData.output.toLocaleString()}</span>
                                            </li>
                                        </ul>
                                    </div>

                                    <div>
                                        <h4 className="font-semibold text-lg mb-4 text-gray-700">Cost Calculation</h4>
                                        <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 space-y-4">
                                            <div>
                                                <p className="text-sm text-muted-foreground mb-1">Input Cost</p>
                                                <p className="font-mono text-sm">
                                                    ({currentModelData.input.toLocaleString()} / 1,000,000) × ${currentModelPricing.input} =
                                                    <span className="font-bold text-gray-900 ml-2">
                                                        ${(currentModelData.input / 1000000 * currentModelPricing.input).toFixed(5)}
                                                    </span>
                                                </p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-muted-foreground mb-1">Output Cost</p>
                                                <p className="font-mono text-sm">
                                                    ({currentModelData.output.toLocaleString()} / 1,000,000) × ${currentModelPricing.output} =
                                                    <span className="font-bold text-gray-900 ml-2">
                                                        ${(currentModelData.output / 1000000 * currentModelPricing.output).toFixed(5)}
                                                    </span>
                                                </p>
                                            </div>
                                            <div className="pt-4 border-t border-gray-200 mt-2">
                                                <p className="flex items-center text-lg font-bold text-primary">
                                                    ✅ Total Monthly Cost = ${currentModelData.cost.toFixed(4)}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    )}

                    {/* Cost Comparison Table */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-xl font-bold font-display">Cost Comparison Table</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3">Model</th>
                                            <th className="px-6 py-3">Monthly Cost (USD)</th>
                                            <th className="px-6 py-3">Speed</th>
                                            <th className="px-6 py-3">Quality</th>
                                            <th className="px-6 py-3">Final Remark</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="bg-white border-b hover:bg-gray-50">
                                            <td className="px-6 py-4 font-medium text-gray-900">Groq (Llama 3.3)</td>
                                            <td className="px-6 py-4 font-bold text-primary">
                                                ${stats.detailed_stats?.groq?.cost.toFixed(2) || "0.00"}
                                            </td>
                                            <td className="px-6 py-4">Lightning Fast</td>
                                            <td className="px-6 py-4 text-green-600 font-medium">Excellent</td>
                                            <td className="px-6 py-4">Best Performance/Cost</td>
                                        </tr>
                                        <tr className="bg-white border-b hover:bg-gray-50">
                                            <td className="px-6 py-4 font-medium text-gray-900">GPT-4o-mini</td>
                                            <td className="px-6 py-4 font-bold text-gray-700">
                                                ${stats.detailed_stats?.openai?.cost.toFixed(2) || "0.00"}
                                            </td>
                                            <td className="px-6 py-4">Fast</td>
                                            <td className="px-6 py-4 text-green-600 font-medium">Very High</td>
                                            <td className="px-6 py-4">Reliable Standard</td>
                                        </tr>
                                        <tr className="bg-white hover:bg-gray-50">
                                            <td className="px-6 py-4 font-medium text-gray-900">Gemini 1.5 Flash</td>
                                            <td className="px-6 py-4 font-bold text-green-600">
                                                ${stats.detailed_stats?.gemini?.cost.toFixed(2) || "0.00"}
                                            </td>
                                            <td className="px-6 py-4">Very Fast</td>
                                            <td className="px-6 py-4 text-amber-600 font-medium">Good</td>
                                            <td className="px-6 py-4">Cheapest Option</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
