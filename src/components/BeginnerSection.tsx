import { CheckCircle2, BookOpen, Users, Calendar, Code } from "lucide-react";

const features = [
  {
    icon: CheckCircle2,
    title: "No Prior Experience Required",
    description: "We accept students, fresh graduates, and self-taught learners with zero industry experience.",
  },
  {
    icon: BookOpen,
    title: "Learn From Fundamentals",
    description: "Start from basics and progress to production-level work with our structured curriculum.",
  },
  {
    icon: Users,
    title: "Guided by Senior Engineers",
    description: "Every fresher is paired with experienced mentors who provide hands-on guidance.",
  },
  {
    icon: Calendar,
    title: "Weekly Learning Sessions",
    description: "Regular knowledge transfer sessions, code reviews, and skill assessments.",
  },
];

const BeginnerSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Beginner-First Approach</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
              Designed for Those{" "}
              <span className="text-gradient">Starting From Zero</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              We believe talent is built, not found. Our programs are specifically designed 
              for students, fresh graduates, and self-taught learners who want real-world 
              exposure without prior industry experience.
            </p>
            
            <div className="flex items-center gap-4 p-4 rounded-xl bg-primary/10 border border-primary/20">
              <Code className="h-8 w-8 text-primary flex-shrink-0" />
              <div>
                <div className="font-semibold text-foreground">Learn → Build → Deploy</div>
                <div className="text-sm text-muted-foreground">From fundamentals to production in months</div>
              </div>
            </div>
          </div>

          {/* Right Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group p-5 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-glow"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="p-2 rounded-lg bg-primary/10 text-primary w-fit mb-3 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-foreground mb-2 text-sm">{feature.title}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeginnerSection;
