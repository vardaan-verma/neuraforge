import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Sparkles, GraduationCap, Code, Users } from "lucide-react";
import JobCard from "@/components/careers/JobCard";
import SelectionProcess from "@/components/careers/SelectionProcess";
import jobPositions, { selectionProcess } from "@/data/jobPositions";

const Careers = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">We're Hiring Freshers!</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Start Your Career at <span className="text-gradient">NeuraForge Labs</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              We believe talent is built, not found. Our career programs are designed for 
              students, fresh graduates, and self-taught learners who want real-world exposure.
            </p>
          </div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border/50">
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">No Experience Needed</h3>
                <p className="text-sm text-muted-foreground">We train you from scratch</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border/50">
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <Code className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Real Projects</h3>
                <p className="text-sm text-muted-foreground">Work on production systems</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border/50">
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">1:4 Mentor Ratio</h3>
                <p className="text-sm text-muted-foreground">Personalized guidance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selection Process */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <SelectionProcess steps={selectionProcess} />
        </div>
      </section>

      {/* Job Listings Section */}
      <section className="py-16" id="apply">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-foreground mb-8">Open Positions</h2>
          
          <div className="space-y-8">
            {jobPositions.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Careers;
