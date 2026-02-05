import { Zap, Target, Users } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-primary font-medium text-sm uppercase tracking-wider">About Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-6">
              Pioneering AI Innovation with{" "}
              <span className="text-gradient">Fresh Talent</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              NeuraForge Labs is a fast-growing AI startup dedicated to solving complex 
              problems through cutting-edge machine learning solutions. We believe in 
              nurturing fresh talent and providing them with hands-on experience in 
              real-world AI projects.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our unique approach combines structured mentorship with practical project 
              work, ensuring every team member grows into a confident ML engineer ready 
              to tackle industry challenges.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid gap-6">
            <div className="group p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-glow">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <Zap className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Innovation First</h3>
                  <p className="text-muted-foreground text-sm">
                    We push boundaries with state-of-the-art AI research and development.
                  </p>
                </div>
              </div>
            </div>

            <div className="group p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-glow">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <Target className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Real Impact</h3>
                  <p className="text-muted-foreground text-sm">
                    Our solutions drive measurable results for businesses across industries.
                  </p>
                </div>
              </div>
            </div>

            <div className="group p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-glow">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Team Growth</h3>
                  <p className="text-muted-foreground text-sm">
                    We invest heavily in training and developing our engineering talent.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
