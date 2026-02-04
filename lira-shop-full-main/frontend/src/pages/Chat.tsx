import { useState, useRef, useEffect } from "react";
import { PanelRightOpen, PanelRightClose } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { ChatMessage } from "@/components/chat/ChatMessage";
import { ChatInput } from "@/components/chat/ChatInput";
import { TypingIndicator } from "@/components/chat/TypingIndicator";
import { SuggestionChips } from "@/components/chat/SuggestionChips";
import { ProductSidebar } from "@/components/products/ProductSidebar";
import { Button } from "@/components/ui/button";
import { VoiceRecorder } from "@/components/chat/VoiceRecorder";
import { AudioPlayer } from "@/components/chat/AudioPlayer";
import { Switch } from "@/components/ui/switch";
import { useLanguage } from "@/hooks/useLanguage";
import { Mic, MessageSquare } from "lucide-react";
import { toast } from "sonner";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: string;
  audioUrl?: string;
  cost?: number;
}

const initialMessages: Message[] = [
  {
    id: "1",
    content: "হ্যালো! আমি আপনার জন্য পারফেক্ট প্রোডাক্ট খুঁজে পেতে সাহায্য করতে এখানে আছি। আজ আপনি কী খুঁজছেন? ✨",
    isUser: false,
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  },
];

const suggestions = [
  "শুষ্ক ত্বকের জন্য প্রোডাক্ট",
  "গ্লো সিরামে কী আছে?",
  "৳৩০০০ এর নিচে সুপারিশ",
  "গর্ভাবস্থায় নিরাপদ প্রোডাক্ট",
];

const Chat = () => {
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [isTyping, setIsTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [voiceMode, setVoiceMode] = useState(false);
  const [processingVoice, setProcessingVoice] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const { language } = useLanguage();
  const [chatLanguage, setChatLanguage] = useState<"bn" | "en">(language);
  const sessionIdRef = useRef<string>(
    (typeof globalThis !== 'undefined' && globalThis.crypto && 'randomUUID' in globalThis.crypto)
      ? globalThis.crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`
  );
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (message: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      content: message,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
          model_service: "groq",  // Force Groq for real AI responses
          session_id: sessionIdRef.current,
          ui_language: chatLanguage
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();

      // If voice mode is on, synthesize speech
      let audioUrl = undefined;
      console.log("🔊 Voice Mode Status:", voiceMode ? "ENABLED" : "DISABLED");

      if (voiceMode) {
        console.log("🎤 Attempting TTS for text:", data.response.substring(0, 50) + "...");
        try {
          const ttsApiUrl = `${API_URL}/api/voice/synthesize`;
          console.log("📡 TTS API URL:", ttsApiUrl);

          const ttsResponse = await fetch(ttsApiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: data.response })
          });

          console.log("📥 TTS Response Status:", ttsResponse.status, ttsResponse.statusText);

          if (!ttsResponse.ok) {
            const errorText = await ttsResponse.text();
            console.error("❌ TTS API Error:", errorText);
            toast.error("Voice generation failed. Check console for details.");
          } else {
            const ttsData = await ttsResponse.json();
            console.log("✅ TTS Response Data:", ttsData);

            if (ttsData.audio_url) {
              audioUrl = ttsData.audio_url;
              console.log("🔊 Audio URL Set:", audioUrl);
            } else if (ttsData.error) {
              console.error("❌ TTS Error:", ttsData.error);
              toast.error(`Voice error: ${ttsData.error}`);
            } else {
              console.warn("⚠️ No audio_url in TTS response");
            }
          }
        } catch (e) {
          console.error("❌ TTS generation failed with exception:", e);
          toast.error("Voice generation error. See console.");
        }
      } else {
        console.log("📝 Text-only mode - skipping TTS");
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.response,
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        audioUrl: audioUrl
      };

      console.log("💬 AI Message created with audioUrl:", aiMessage.audioUrl);
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "Sorry, I'm having trouble connecting to the server. Please try again later.",
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleVoiceRecording = async (audioBlob: Blob) => {
    setProcessingVoice(true);
    try {
      const formData = new FormData();
      // MediaRecorder produces webm by default
      formData.append('audio', audioBlob, 'recording.webm');
      formData.append("ui_language", chatLanguage);

      const response = await fetch(`${API_URL}/api/voice/transcribe`, {
        method: "POST",
        body: formData
      });

      if (!response.ok) throw new Error("Transcription failed");

      const data = await response.json();
      if (data.text) {
        setVoiceError(null);
        handleSend(data.text);
      }
    } catch (error) {
      console.error("Voice processing error", error);
      toast.error("Failed to process voice. Please try again.");
      setVoiceError("Voice failed — please type your message instead.");
    } finally {
      setProcessingVoice(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSend(suggestion);
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      <Header />

      <div className="flex-1 flex overflow-hidden">
        {/* Main Chat Area */}
        <main className="flex-1 flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">

            {/* Voice Toggle Commented Out */}
            {/* Voice Mode Toggle */}
            <div className="flex justify-center mb-4 sticky top-0 z-10">
              <div className="bg-background/80 backdrop-blur-sm border border-border rounded-full px-4 py-2 flex items-center gap-3 shadow-sm">
                <div className={`flex items-center gap-2 text-sm ${!voiceMode ? "text-primary font-medium" : "text-muted-foreground"}`}>
                  <MessageSquare className="w-4 h-4" />
                  Text Mode
                </div>
                <Switch checked={voiceMode} onCheckedChange={setVoiceMode} />
                <div className={`flex items-center gap-2 text-sm ${voiceMode ? "text-primary font-medium" : "text-muted-foreground"}`}>
                  <Mic className="w-4 h-4" />
                  Voice Mode
                </div>
              </div>
            </div>

            {messages.map((message) => (
              <div key={message.id} className="flex flex-col gap-2">
                <ChatMessage
                  message={message.content}
                  isUser={message.isUser}
                  timestamp={message.timestamp}
                />
                {/* Audio Player Commented Out */}
                {!message.isUser && message.audioUrl && (
                  <div className="ml-12">
                    <AudioPlayer src={message.audioUrl} autoPlay={voiceMode} />
                  </div>
                )}
              </div>
            ))}
            {isTyping && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-border p-4 md:p-6 bg-background">
            {messages.length <= 1 && (
              <div className="mb-4">
                <SuggestionChips suggestions={suggestions} onSelect={handleSuggestionClick} />
              </div>
            )}

            <div className="flex items-center gap-3">
              {/* Voice Recorder Commented Out */}
              <VoiceRecorder onRecordingComplete={handleVoiceRecording} isProcessing={processingVoice} />

              <button
                type="button"
                onClick={() => setChatLanguage((prev) => (prev === "bn" ? "en" : "bn"))}
                className="px-2.5 py-1 rounded-full border border-border bg-muted text-xs font-semibold text-muted-foreground hover:bg-muted/80 transition-colors"
                title="Toggle chat language"
              >
                {chatLanguage === "bn" ? "বাংলা" : "EN"}
              </button>

              <div className="flex-1">
                <ChatInput onSend={handleSend} disabled={isTyping} />
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden"
              >
                {sidebarOpen ? <PanelRightClose className="w-5 h-5" /> : <PanelRightOpen className="w-5 h-5" />}
              </Button>
            </div>

            {voiceError && (
              <div className="mt-2 text-xs text-muted-foreground">
                {voiceError}
              </div>
            )}
          </div>
        </main>

        <div className="hidden lg:block">
          <ProductSidebar isOpen={true} onClose={() => setSidebarOpen(false)} />
        </div>

        <div className="lg:hidden">
          <ProductSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        </div>
      </div>
    </div>
  );
};

export default Chat;
