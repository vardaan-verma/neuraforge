import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  BookOpen, 
  Users, 
  Calendar, 
  Code, 
  CheckCircle2, 
  FileText, 
  MessageSquare,
  GraduationCap,
  Target
} from "lucide-react";

const learningPhases = [
  {
    phase: 1,
    title: "Onboarding",
    duration: "Week 1-2",
    items: [
      "Introduction to NeuraForge culture and processes",
      "Setup development environment",
      "Meet your mentor and team",
      "Review learning roadmap"
    ]
  },
  {
    phase: 2,
    title: "Fundamentals",
    duration: "Week 3-6",
    items: [
      "Core technology training (based on role)",
      "Basic project contributions",
      "Daily standups and learning sessions",
      "First code review experience"
    ]
  },
  {
    phase: 3,
    title: "Applied Learning",
    duration: "Week 7-12",
    items: [
      "Work on real project features",
      "Pair programming with seniors",
      "Weekly knowledge transfer sessions",
      "Build your first complete feature"
    ]
  },
  {
    phase: 4,
    title: "Production Ready",
    duration: "Month 4+",
    items: [
      "Lead small features independently",
      "Code review responsibilities",
      "Mentor newer joiners",
      "Contribute to technical decisions"
    ]
  }
];

const Learning = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Learning & Growth</span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mt-2 mb-6">
              Your Journey From <span className="text-gradient">Zero to Engineer</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              We don't expect you to know everything. Our structured learning program 
              takes you from fundamentals to production-ready in months, not years.
            </p>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl bg-card border border-border/50 text-center">
              <BookOpen className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Learn From Scratch</h3>
              <p className="text-sm text-muted-foreground">No prior experience required</p>
            </div>
            <div className="p-6 rounded-xl bg-card border border-border/50 text-center">
              <Users className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">1:4 Mentor Ratio</h3>
              <p className="text-sm text-muted-foreground">Personalized attention</p>
            </div>
            <div className="p-6 rounded-xl bg-card border border-border/50 text-center">
              <Calendar className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Weekly Sessions</h3>
              <p className="text-sm text-muted-foreground">Regular knowledge transfer</p>
            </div>
            <div className="p-6 rounded-xl bg-card border border-border/50 text-center">
              <Code className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Real Projects</h3>
              <p className="text-sm text-muted-foreground">Production-level work</p>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Phases */}
      <section className="py-16 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              The NeuraForge <span className="text-gradient">Learning Path</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A structured approach to building your skills from ground up.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {learningPhases.map((phase) => (
              <div 
                key={phase.phase}
                className="bg-card border border-border/50 rounded-2xl p-6 hover:border-primary/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    {phase.phase}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{phase.title}</div>
                    <div className="text-xs text-primary">{phase.duration}</div>
                  </div>
                </div>
                <ul className="space-y-2">
                  {phase.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                What You'll <span className="text-gradient">Get</span>
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50">
                  <FileText className="h-6 w-6 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Internal Documentation</h3>
                    <p className="text-sm text-muted-foreground">
                      Access to comprehensive learning materials, tutorials, and best practices documentation.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50">
                  <MessageSquare className="h-6 w-6 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Senior-Led Sessions</h3>
                    <p className="text-sm text-muted-foreground">
                      Weekly sessions where senior engineers share knowledge on advanced topics.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50">
                  <GraduationCap className="h-6 w-6 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Skill Certifications</h3>
                    <p className="text-sm text-muted-foreground">
                      Earn internal certifications as you complete learning milestones.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border/50">
                  <Target className="h-6 w-6 text-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Career Roadmap</h3>
                    <p className="text-sm text-muted-foreground">
                      Clear progression path with defined milestones and growth opportunities.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border/50 rounded-2xl p-8">
              <h3 className="text-xl font-bold text-foreground mb-6">Sample Weekly Schedule</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                  <span className="text-foreground font-medium">Monday</span>
                  <span className="text-sm text-muted-foreground">Team Standup + Project Work</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                  <span className="text-foreground font-medium">Tuesday</span>
                  <span className="text-sm text-muted-foreground">Pair Programming Session</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                  <span className="text-foreground font-medium">Wednesday</span>
                  <span className="text-sm text-muted-foreground">Knowledge Transfer Session</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                  <span className="text-foreground font-medium">Thursday</span>
                  <span className="text-sm text-muted-foreground">Code Review + Feedback</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                  <span className="text-foreground font-medium">Friday</span>
                  <span className="text-sm text-muted-foreground">1:1 Mentor Check-in</span>
                </div>
              </div>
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
              Ready to Start <span className="text-gradient">Learning?</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Join our team and begin your journey from beginner to production-ready engineer.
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

export default Learning;
