import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle2, Calendar, Clock, Video, BookOpen, Mail, Loader2, Shield, User } from "lucide-react";

const Selection = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isVerifying, setIsVerifying] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Initial loading
    const loadTimer = setTimeout(() => {
      setIsLoading(false);
      setIsVerifying(true);
    }, 2000);

    // Verification phase
    const verifyTimer = setTimeout(() => {
      setIsVerifying(false);
    }, 3500);

    // Show final content
    const contentTimer = setTimeout(() => {
      setShowContent(true);
    }, 4000);

    return () => {
      clearTimeout(loadTimer);
      clearTimeout(verifyTimer);
      clearTimeout(contentTimer);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-32 pb-20 relative min-h-screen">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto">
            {/* Loading State */}
            {isLoading && (
              <div className="text-center animate-fade-in">
                <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-card border border-border/50 mb-8">
                  <Loader2 className="h-5 w-5 text-primary animate-spin" />
                  <span className="text-foreground font-medium">Processing Application...</span>
                </div>
                <div className="h-2 w-64 mx-auto bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: "45%" }} />
                </div>
                <p className="text-sm text-muted-foreground mt-4">Please wait while we process your details</p>
              </div>
            )}

            {/* Verification State */}
            {isVerifying && !isLoading && (
              <div className="text-center animate-fade-in">
                <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-card border border-primary/30 mb-8">
                  <Shield className="h-5 w-5 text-primary animate-pulse" />
                  <span className="text-foreground font-medium">Verifying Candidate Profile...</span>
                </div>
                <div className="h-2 w-64 mx-auto bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: "85%" }} />
                </div>
                <p className="text-sm text-muted-foreground mt-4">Cross-referencing with HR database</p>
              </div>
            )}

            {/* Final Content */}
            {!isLoading && !isVerifying && (
              <div className={`transition-all duration-700 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
                {/* Status Badge */}
                <div className="flex justify-center mb-8">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="text-sm font-semibold text-green-500">SHORTLISTED</span>
                  </div>
                </div>

                {/* Success Banner */}
                <div className="text-center mb-12">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/10 border border-green-500/30 mb-6 animate-scale-in">
                    <CheckCircle2 className="h-10 w-10 text-green-500" />
                  </div>
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                    🎉 Congratulations!
                  </h1>
                  <p className="text-xl text-muted-foreground mb-2">
                    You have been successfully <span className="text-primary font-semibold">shortlisted for the Technical Interview Round</span>
                  </p>
                  <p className="text-lg text-muted-foreground">
                    at <span className="text-gradient font-bold">NeuraForge Labs</span>
                  </p>
                </div>

                {/* Candidate Details Card */}
                <div className="bg-card border border-border/50 rounded-2xl p-6 mb-6 shadow-elevated">
                  <div className="flex items-center gap-3 mb-4">
                    <User className="h-5 w-5 text-primary" />
                    <span className="font-semibold text-foreground">Position Details</span>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Role:</span>
                      <span className="text-foreground font-medium ml-2">Machine Learning Engineer – Fresher</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Type:</span>
                      <span className="text-foreground font-medium ml-2">Full-time (Remote/Hybrid)</span>
                    </div>
                  </div>
                </div>

                {/* Interview Details Card */}
                <div className="bg-card border border-border/50 rounded-2xl p-8 mb-8 shadow-elevated">
                  <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    Interview Details
                  </h2>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-primary/10 text-primary">
                          <Video className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">Interview Mode</div>
                          <div className="font-semibold text-foreground">Virtual (Google Meet)</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-primary/10 text-primary">
                          <Clock className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">Duration</div>
                          <div className="font-semibold text-foreground">30–45 minutes</div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-primary/10 text-primary">
                          <BookOpen className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground mb-2">Focus Areas</div>
                          <ul className="space-y-1">
                            <li className="text-foreground flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                              Python Basics
                            </li>
                            <li className="text-foreground flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                              Core Machine Learning Concepts
                            </li>
                            <li className="text-foreground flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                              Problem-Solving Approach
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Next Steps Card */}
                <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 text-center">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <Mail className="h-5 w-5 text-primary" />
                    <span className="font-semibold text-foreground">What's Next?</span>
                  </div>
                  <p className="text-muted-foreground">
                    Our recruitment team will contact you shortly with the interview schedule and further instructions.
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Please ensure your email and phone number are accessible.
                  </p>
                </div>

                {/* Syncing Animation */}
                <div className="mt-8 flex items-center justify-center gap-3 text-sm text-muted-foreground">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" style={{ animationDelay: "300ms" }} />
                  </div>
                  <span>Syncing with HR portal...</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Selection;
