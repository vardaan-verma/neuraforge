import { Brain, Code, Database, BarChart3 } from "lucide-react";

const domains = [
  {
    icon: Brain,
    title: "AI Model Development",
    description: "Build intelligent systems using machine learning, deep learning, and neural networks for real-world applications.",
    tags: ["Machine Learning", "Deep Learning", "NLP"],
  },
  {
    icon: Code,
    title: "Software Engineering",
    description: "Develop robust, scalable applications with modern frameworks and best practices in software development.",
    tags: ["Full-Stack", "APIs", "Cloud"],
  },
  {
    icon: Database,
    title: "Data-Driven Systems",
    description: "Design and implement data pipelines, databases, and analytics platforms that power intelligent decisions.",
    tags: ["Data Engineering", "Analytics", "ETL"],
  },
  {
    icon: BarChart3,
    title: "Mentorship-Based Learning",
    description: "Learn from experienced professionals through structured programs designed for absolute beginners.",
    tags: ["1:4 Ratio", "Code Reviews", "Weekly Sessions"],
  },
];

const DomainsSection = () => {
  return (
    <section className="py-24 relative bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">What We Do</span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">
            Building Products, <span className="text-gradient">Building Talent</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We develop cutting-edge technology solutions while nurturing the next generation of engineers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {domains.map((domain, index) => (
            <div
              key={domain.title}
              className="group relative p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-elevated overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="p-3 rounded-xl bg-primary/10 text-primary w-fit mb-5 group-hover:scale-110 group-hover:shadow-glow transition-all duration-300">
                  <domain.icon className="h-6 w-6" />
                </div>

                <h3 className="text-lg font-bold text-foreground mb-2">{domain.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{domain.description}</p>

                <div className="flex flex-wrap gap-2">
                  {domain.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DomainsSection;
