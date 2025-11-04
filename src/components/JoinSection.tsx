import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Sparkles } from "lucide-react";

export const JoinSection = () => {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    toast({
      title: "Welcome to RIT Deepstation AI Club! 🎉",
      description:
        "We'll send you updates about upcoming events and activities.",
    });
    setEmail("");
  };

  return (
    <section id="join" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-mesh opacity-30" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="bg-card/30 backdrop-blur-xl rounded-3xl border border-primary/30 p-8 md:p-12 text-center animate-glow-pulse">
            <Sparkles className="w-12 h-12 text-primary mx-auto mb-6 animate-float" />

            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Join the <span className="glow-purple">Revolution</span>
            </h2>

            <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
              Become part of our growing community of AI enthusiasts. Get access
              to exclusive workshops, events, and resources.
            </p>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-background border-border focus:border-primary h-12"
                required
              />
              <Button
                type="submit"
                size="lg"
                className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 border-glow font-semibold h-12 px-8"
              >
                Join Now
              </Button>
            </form>

            <p className="text-xs text-muted-foreground mt-4">
              No spam, just AI awesomeness. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
