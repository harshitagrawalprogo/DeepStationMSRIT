import { useState } from "react";
import { Home, Calendar, BookOpen, Library, Mail, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  icon: React.ReactNode;
  href: string;
}

const navItems: NavItem[] = [
  { label: "Home", icon: <Home className="w-5 h-5" />, href: "#home" },
  { label: "Events", icon: <Calendar className="w-5 h-5" />, href: "#events" },
  { label: "Blog", icon: <BookOpen className="w-5 h-5" />, href: "#blog" },
  {
    label: "Team",
    icon: <Library className="w-5 h-5" />,
    href: "#resources",
  },
  { label: "Contact", icon: <Mail className="w-5 h-5" />, href: "#contact" },
];

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const handleNavClick = (href: string) => {
    const section = href.replace("#", "");
    setActiveSection(section);
    setIsOpen(false);

    // Smooth scroll to section
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 lg:hidden bg-card/80 backdrop-blur-sm border border-primary/20 hover:border-primary/40"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </Button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-full w-64 bg-sidebar border-r border-sidebar-border z-40 transition-transform duration-300 ease-in-out",
          "flex flex-col",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        {/* Logo/Header */}
        <div className="p-6 border-b border-sidebar-border">
          <h1 className="text-2xl font-bold font-mono glow-blue">
            RIT DeepStation AI Club
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Explore AI Innovation
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace("#", "");
            return (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                  "hover:bg-sidebar-accent",
                  isActive &&
                    "bg-sidebar-accent border border-primary/30 border-glow"
                )}
              >
                <span
                  className={
                    isActive ? "text-primary" : "text-muted-foreground"
                  }
                >
                  {item.icon}
                </span>
                <span
                  className={cn(
                    "font-medium",
                    isActive
                      ? "text-primary glow-blue"
                      : "text-sidebar-foreground"
                  )}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-sidebar-border">
          <p className="text-xs text-muted-foreground text-center">
            © 2025 AI Club
          </p>
        </div>
      </aside>
    </>
  );
};
