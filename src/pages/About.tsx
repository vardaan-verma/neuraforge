import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  Award, 
  Briefcase, 
  GraduationCap, 
  Users, 
  Target, 
  Lightbulb,
  Code,
  MessageSquare,
  Calendar,
  CheckCircle2
} from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 relative">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">About Us</span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mt-2 mb-6">
              Where Beginners Become{" "}
              <span className="text-gradient">Engineers</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              NeuraForge Labs is an early-stage technology company focused on building 
              intelligent systems while nurturing early-career talent through hands-on mentorship.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Who We Are</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  NeuraForge Labs is a talent-focused technology startup that combines 
                  real product development with structured learning programs. We're not 
                  just building software—we're building careers.
                </p>
                <p>
                  Our team consists of senior ML engineers, backend architects, and data 
                  professionals who are passionate about mentoring the next generation of 
                  tech talent.
                </p>
                <p>
                  We operate with a strong emphasis on learning, mentorship, and growth. 
                  Every project we undertake is also an opportunity for our junior team 
                  members to learn production-level skills under expert guidance.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-xl bg-card border border-border/50 text-center">
                <div className="text-4xl font-bold text-gradient mb-2">2023</div>
                <div className="text-sm text-muted-foreground">Founded</div>
              </div>
              <div className="p-6 rounded-xl bg-card border border-border/50 text-center">
                <div className="text-4xl font-bold text-gradient mb-2">100+</div>
                <div className="text-sm text-muted-foreground">Freshers Trained</div>
              </div>
              <div className="p-6 rounded-xl bg-card border border-border/50 text-center">
                <div className="text-4xl font-bold text-gradient mb-2">1:4</div>
                <div className="text-sm text-muted-foreground">Mentor Ratio</div>
              </div>
              <div className="p-6 rounded-xl bg-card border border-border/50 text-center">
                <div className="text-4xl font-bold text-gradient mb-2">95%</div>
                <div className="text-sm text-muted-foreground">Placement Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mentorship Model Section */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Approach</span>
            <h2 className="text-3xl font-bold text-foreground mt-2 mb-4">
              The NeuraForge <span className="text-gradient">Mentorship Model</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A structured approach to turning beginners into production-ready engineers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-glow">
              <div className="p-3 rounded-lg bg-primary/10 text-primary w-fit mb-4">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-foreground mb-2">1 Senior : 4 Juniors</h3>
              <p className="text-sm text-muted-foreground">
                Every senior engineer mentors a small group of freshers for personalized attention.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-glow">
              <div className="p-3 rounded-lg bg-primary/10 text-primary w-fit mb-4">
                <Code className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Code Reviews</h3>
              <p className="text-sm text-muted-foreground">
                All code is reviewed by seniors with detailed feedback for improvement.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-glow">
              <div className="p-3 rounded-lg bg-primary/10 text-primary w-fit mb-4">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Weekly Sessions</h3>
              <p className="text-sm text-muted-foreground">
                Regular knowledge transfer sessions on new technologies and concepts.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-glow">
              <div className="p-3 rounded-lg bg-primary/10 text-primary w-fit mb-4">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-foreground mb-2">Structured Roadmap</h3>
              <p className="text-sm text-muted-foreground">
                Clear learning paths with milestones from beginner to production-ready.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Our Core <span className="text-gradient">Values</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do at NeuraForge Labs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-card border border-border/50 text-center hover:border-primary/30 transition-all duration-300">
              <div className="inline-flex p-4 rounded-2xl bg-primary/10 text-primary mb-6">
                <Lightbulb className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Learn by Doing</h3>
              <p className="text-muted-foreground text-sm">
                Theory is important, but real learning happens when you apply it to 
                solve actual problems on real projects.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-card border border-border/50 text-center hover:border-primary/30 transition-all duration-300">
              <div className="inline-flex p-4 rounded-2xl bg-primary/10 text-primary mb-6">
                <MessageSquare className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Collaboration First</h3>
              <p className="text-muted-foreground text-sm">
                Great software is built by great teams. We foster an environment of open 
                communication and mutual support.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-card border border-border/50 text-center hover:border-primary/30 transition-all duration-300">
              <div className="inline-flex p-4 rounded-2xl bg-primary/10 text-primary mb-6">
                <Target className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Impact Driven</h3>
              <p className="text-muted-foreground text-sm">
                Every project we undertake must create real value—for our clients, 
                our team, and society.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              What We Offer <span className="text-gradient">Freshers</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A comprehensive program designed to transform beginners into industry-ready engineers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl bg-card border border-border/50 hover:shadow-glow transition-all duration-300">
              <GraduationCap className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-bold text-foreground mb-2">Mentorship Program</h3>
              <p className="text-sm text-muted-foreground">
                Direct guidance from senior engineers with industry experience.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border/50 hover:shadow-glow transition-all duration-300">
              <Briefcase className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-bold text-foreground mb-2">Real Projects</h3>
              <p className="text-sm text-muted-foreground">
                Work on production-level projects from day one.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border/50 hover:shadow-glow transition-all duration-300">
              <Award className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-bold text-foreground mb-2">Skill Certification</h3>
              <p className="text-sm text-muted-foreground">
                Earn recognized credentials as you complete milestones.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-card border border-border/50 hover:shadow-glow transition-all duration-300">
              <Users className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-bold text-foreground mb-2">Community</h3>
              <p className="text-sm text-muted-foreground">
                Join a network of peers and alumni in the tech space.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-neon-blue/5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Ready to Start Your <span className="text-gradient">Journey?</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Check out our current openings and take the first step toward your tech career.
            </p>
            <Link to="/careers">
              <Button variant="neon" size="xl">
                View Open Positions
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
