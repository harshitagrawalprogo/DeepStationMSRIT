import { Brain, Users, Rocket } from "lucide-react";

const features = [
  {
    icon: <Brain className="w-8 h-8" />,
    title: "Learn & Innovate",
    description:
      "Dive deep into AI concepts through hands-on workshops, projects, and collaborative learning experiences.",
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Build Community",
    description:
      "Connect with fellow AI enthusiasts, share ideas, and collaborate on cutting-edge projects.",
  },
  {
    icon: <Rocket className="w-8 h-8" />,
    title: "Launch Projects",
    description:
      "Transform your ideas into reality with access to resources, mentorship, and a supportive community.",
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-radial opacity-50" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="glow-blue">DeepStation AI Club x RIT</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're a community of students passionate about exploring the
            frontiers of artificial intelligence and shaping the future of
            technology.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 animate-fade-in group"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="text-primary mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 font-mono">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
