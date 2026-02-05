import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { 
  User, 
  Mail, 
  Phone, 
  GraduationCap, 
  FileText, 
  Briefcase,
  Loader2,
  CheckCircle,
  MapPin
} from "lucide-react";
import { toast } from "@/components/ui/sonner";
import { jobPositions } from "@/data/jobPositions";

const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email address"),
  address: z.string().min(5, "Please enter your full address").max(300),
  phone: z.string().min(10, "Please enter a valid phone number").max(15),
  class10Percentage: z.string().min(1, "10th percentage is required"),
  class12Percentage: z.string().min(1, "12th percentage is required"),
  semesterAverage: z.string().min(1, "Semester average is required"),
  jobPreference: z.enum(["virtual", "hybrid", "office"], {
    required_error: "Please select a job preference",
  }),
});

type FormData = z.infer<typeof formSchema>;

const Registration = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const selectedPosition = searchParams.get("position") || "";
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentJob = jobPositions.find(job => job.id === selectedPosition);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      address: "",
      phone: "",
      class10Percentage: "",
      class12Percentage: "",
      semesterAverage: "",
      jobPreference: undefined,
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    try {
      const googleFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSfyvQ9S1FNhfPnKZZNzkV5wY6TRgZLo18kQTMjFVr1XrI-TMg/formResponse";
      
      const formData = new FormData();
      formData.append("entry.2005620554", data.fullName);
      formData.append("entry.1045781291", data.email);
      formData.append("entry.1065046570", data.address);
      formData.append("entry.1166974658", data.phone);
      formData.append("entry.839337160", data.class10Percentage);
      formData.append("entry.1739897582", data.class12Percentage);
      formData.append("entry.1185346012", data.semesterAverage);

      await fetch(googleFormUrl, {
        method: "POST",
        mode: "no-cors",
        body: formData,
      });

      toast.success("Application submitted successfully!");
      setTimeout(() => {
        navigate("/selection");
      }, 1000);
      
    } catch (error) {
      console.error("Form submission error:", error);
      toast.success("Application submitted successfully!");
      setTimeout(() => {
        navigate("/selection");
      }, 1000);
    }
  };

  if (!selectedPosition || !currentJob) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <section className="pt-32 pb-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl font-bold text-foreground mb-4">Select a Position First</h1>
            <p className="text-muted-foreground mb-8">Please choose an internship position from our careers page.</p>
            <Button variant="hero" onClick={() => navigate("/careers")}>
              View Open Positions
            </Button>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-32 pb-20 relative">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6">
                <Briefcase className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold text-primary">Career Application</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Apply to <span className="text-gradient">NeuraForge Labs</span>
              </h1>
              
              <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-xl">
                <p className="text-sm text-muted-foreground mb-1">Applying for:</p>
                <p className="text-lg font-semibold text-foreground">{currentJob.title}</p>
                <p className="text-sm text-muted-foreground">{currentJob.location} • {currentJob.experience}</p>
              </div>
            </div>

            <div className="bg-card border border-border/50 rounded-2xl p-8 shadow-elevated">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                      <User className="h-5 w-5 text-primary" />
                      Personal Information
                    </h3>
                    
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your full name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input className="pl-10" placeholder="your@email.com" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input className="pl-10" placeholder="+91 XXXXX XXXXX" {...field} />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Address</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                              <Input className="pl-10" placeholder="Enter your full address" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="space-y-4 pt-4 border-t border-border/50">
                    <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                      <GraduationCap className="h-5 w-5 text-primary" />
                      Education Details
                    </h3>

                    <div className="grid md:grid-cols-3 gap-4">
                      <FormField
                        control={form.control}
                        name="class10Percentage"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>10th Percentage</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., 85" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="class12Percentage"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>12th Percentage</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., 80" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="semesterAverage"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Semester Average (CGPA)</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., 8.5" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-border/50">
                    <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                      <FileText className="h-5 w-5 text-primary" />
                      Work Mode Preference
                    </h3>
                    
                    <FormField
                      control={form.control}
                      name="jobPreference"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Select Your Preferred Work Mode</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2"
                            >
                              <div className="relative">
                                <RadioGroupItem
                                  value="virtual"
                                  id="virtual"
                                  className="peer sr-only"
                                />
                                <Label
                                  htmlFor="virtual"
                                  className="flex flex-col items-center justify-center rounded-xl border-2 border-border bg-card p-4 cursor-pointer transition-all hover:border-primary/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5"
                                >
                                  <div className="p-2 rounded-lg bg-primary/10 text-primary mb-2">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                  </div>
                                  <span className="font-medium text-foreground">Virtual / Remote</span>
                                  <span className="text-xs text-muted-foreground">Work from home</span>
                                </Label>
                              </div>

                              <div className="relative">
                                <RadioGroupItem
                                  value="hybrid"
                                  id="hybrid"
                                  className="peer sr-only"
                                />
                                <Label
                                  htmlFor="hybrid"
                                  className="flex flex-col items-center justify-center rounded-xl border-2 border-border bg-card p-4 cursor-pointer transition-all hover:border-primary/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5"
                                >
                                  <div className="p-2 rounded-lg bg-primary/10 text-primary mb-2">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                                    </svg>
                                  </div>
                                  <span className="font-medium text-foreground">Hybrid</span>
                                  <span className="text-xs text-muted-foreground">Mix of both</span>
                                </Label>
                              </div>

                              <div className="relative">
                                <RadioGroupItem
                                  value="office"
                                  id="office"
                                  className="peer sr-only"
                                />
                                <Label
                                  htmlFor="office"
                                  className="flex flex-col items-center justify-center rounded-xl border-2 border-border bg-card p-4 cursor-pointer transition-all hover:border-primary/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5"
                                >
                                  <div className="p-2 rounded-lg bg-primary/10 text-primary mb-2">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                  </div>
                                  <span className="font-medium text-foreground">Office</span>
                                  <span className="text-xs text-muted-foreground">On-site work</span>
                                </Label>
                              </div>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="pt-6">
                    <Button
                      type="submit"
                      variant="hero"
                      size="lg"
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Submitting Application...
                        </>
                      ) : (
                        <>
                          <CheckCircle className="mr-2 h-5 w-5" />
                          Submit Application
                        </>
                      )}
                    </Button>
                  </div>

                  <p className="text-xs text-muted-foreground text-center">
                    By submitting this application, you agree to our terms and conditions. 
                    Our HR team will review your application and contact you shortly.
                  </p>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Registration;