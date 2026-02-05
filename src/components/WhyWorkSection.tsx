import { GraduationCap, Rocket, TrendingUp, Users } from "lucide-react";

const benefits = [
  {
    icon: GraduationCap,
    title: "Structured Mentorship",
    description: "Learn directly from experienced ML engineers who guide your growth every step of the way.",
  },
  {
    icon: Rocket,
    title: "Real Projects",
    description: "Work on production-level AI projects that make a tangible impact in the real world.",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    description: "Clear progression paths with regular feedback and opportunities to take on more responsibility.",
  },
  {
    icon: Users,
    title: "Collaborative Culture",
    description: "Join a supportive team that values learning, experimentation, and knowledge sharing.",
  },
];

const WhyWorkSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Why Join Us</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Why Work With <span className="text-gradient">NeuraForge?</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We're building more than AI—we're building careers. Here's what makes us different.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="group text-center p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-glow"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="inline-flex p-4 rounded-2xl bg-primary/10 text-primary mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                <benefit.icon className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyWorkSection;
