import { Sidebar } from "@/components/Sidebar";
import { ChatInterface } from "@/components/ChatInterface";
import { AboutSection } from "@/components/AboutSection";
import { JoinSection } from "@/components/JoinSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { AnimatedBackground } from "@/components/AnimatedBackground";

const Index = () => {
  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      <Sidebar />

      <main className="lg:ml-64 min-h-screen">
        {/* Hero Section with Chat */}
        <section
          id="home"
          className="min-h-screen flex items-center justify-center px-6 py-20"
        >
          <div className="w-full max-w-6xl">
            <div className="text-center mb-12 animate-fade-in">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 font-mono">
                Welcome to{" "}
                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent glow-blue">
                  AI Club
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
                Where innovation meets intelligence. Join us in exploring the
                future of AI.
              </p>
            </div>

            <div className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <ChatInterface />
            </div>
          </div>
        </section>

        <AboutSection />
        <ProjectsSection />
        <JoinSection />

        {/* Placeholder sections for navigation */}
        <section
          id="events"
          className="min-h-screen flex items-center justify-center px-6 py-20"
        >
          <div className="text-center animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-purple">
              Events Coming Soon
            </h2>
            <p className="text-lg text-muted-foreground">
              Stay tuned for upcoming workshops, hackathons, and guest speakers.
            </p>
          </div>
        </section>

        <section
          id="blog"
          className="min-h-screen flex items-center justify-center px-6 py-20"
        >
          <div className="text-center animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-cyan">
              Blog Coming Soon
            </h2>
            <p className="text-lg text-muted-foreground">
              Insights, tutorials, and news from the AI world.
            </p>
          </div>
        </section>

        <section
          id="resources"
          className="min-h-screen flex items-center justify-center px-6 py-20"
        >
          <div className="text-center animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-blue">
              Resources Coming Soon
            </h2>
            <p className="text-lg text-muted-foreground">
              Curated learning materials, tools, and guides.
            </p>
          </div>
        </section>

        <section
          id="contact"
          className="min-h-screen flex items-center justify-center px-6 py-20"
        >
          <div className="text-center animate-fade-in max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-purple">
              Get in Touch
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Have questions or want to collaborate? We'd love to hear from you!
            </p>
            <div className="space-y-4">
              <p className="text-muted-foreground">
                <span className="text-primary font-mono">Email:</span>{" "}
                Deepstation_ai@msrit.edu
              </p>
              <p className="text-muted-foreground">
                <span className="text-primary font-mono">Discord:</span> Join
                our community server
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border py-8 px-6 text-center text-sm text-muted-foreground">
          <p>© 2025 AI Club. Building the future, one algorithm at a time.</p>
        </footer>
      </main>
    </div>
  );
};

export default Index;
