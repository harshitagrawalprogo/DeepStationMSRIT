import { useState, useRef, useEffect } from "react";
import { Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface Message {
  id: number;
  text: string;
  isUser: boolean;
}

const suggestedPrompts = [
  "What is the AI Club?",
  "Tell me about upcoming events",
  "How can I join the club?",
  "What projects are you working on?",
];

const aiResponses: Record<string, string> = {
  "what is the AI club":
    "The AI Club is a community of students passionate about exploring artificial intelligence, machine learning, and cutting-edge technology. We organize workshops, hackathons, and collaborative projects to help members learn and innovate together.",
  "tell me about upcoming events":
    "We have exciting events coming up! Join us for our weekly AI workshops, monthly hackathons, and guest speaker sessions featuring industry experts. Check out our Events section for the full calendar.",
  "how can i join the club":
    "Joining is easy! Simply scroll down to our 'Join the Club' section and sign up. We welcome all students interested in AI, regardless of their experience level. Let's innovate together!",
  "what projects are you working on":
    "Our members are working on diverse projects including computer vision applications, natural language processing tools, and reinforcement learning experiments. We showcase the best projects in our Featured Projects section!",
};

export const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      text: "Hi there! 👋 I'm the AI Club assistant. How can I help you today?",
      isUser: false,
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now(),
      text: messageText,
      isUser: true,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response with typing delay
    setTimeout(() => {
      const normalizedInput = messageText.toLowerCase().trim();
      let response = aiResponses[normalizedInput];

      if (!response) {
        // Find partial match
        const matchedKey = Object.keys(aiResponses).find(
          (key) =>
            normalizedInput.includes(key) || key.includes(normalizedInput)
        );
        response = matchedKey
          ? aiResponses[matchedKey]
          : "That's an interesting question! Feel free to explore our website or reach out to us directly through the Contact section for more specific information.";
      }

      const aiMessage: Message = {
        id: Date.now() + 1,
        text: response,
        isUser: false,
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="bg-card/50 backdrop-blur-xl rounded-2xl border border-primary/20 shadow-2xl overflow-hidden">
        {/* Chat header */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-4 border-b border-primary/20">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary animate-glow" />
            <h3 className="font-mono font-semibold">Chat with AI Club</h3>
          </div>
        </div>

        {/* Messages */}
        <div className="h-[400px] overflow-y-auto p-4 space-y-4">
          {messages.map((message, index) => (
            <div
              key={message.id}
              className={cn(
                "flex animate-fade-in",
                message.isUser ? "justify-end" : "justify-start"
              )}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl px-4 py-3 shadow-lg",
                  message.isUser
                    ? "bg-primary text-primary-foreground border-glow"
                    : "bg-card border border-border"
                )}
              >
                <p className="text-sm leading-relaxed">{message.text}</p>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start animate-fade-in">
              <div className="bg-card border border-border rounded-2xl px-4 py-3">
                <div className="flex gap-1">
                  <span
                    className="w-2 h-2 bg-primary rounded-full animate-bounce"
                    style={{ animationDelay: "0s" }}
                  />
                  <span
                    className="w-2 h-2 bg-primary rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  />
                  <span
                    className="w-2 h-2 bg-primary rounded-full animate-bounce"
                    style={{ animationDelay: "0.4s" }}
                  />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested prompts */}
        {messages.length === 1 && (
          <div className="px-4 pb-2">
            <p className="text-xs text-muted-foreground mb-2">Try asking:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedPrompts.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => handleSend(prompt)}
                  className="text-xs px-3 py-1.5 bg-muted hover:bg-muted/80 rounded-full border border-border hover:border-primary/40 transition-all"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 border-t border-primary/20 bg-card/30">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-2"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 bg-background border-border focus:border-primary"
              disabled={isTyping}
            />
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim() || isTyping}
              className="bg-primary hover:bg-primary/90 border-glow"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};
