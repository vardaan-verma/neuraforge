import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, HelpCircle, ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    category: "Eligibility",
    questions: [
      {
        q: "Do I need prior industry experience to apply?",
        a: "No! Our programs are specifically designed for freshers, students, and self-taught learners with zero industry experience. We train you from scratch."
      },
      {
        q: "I'm still a student. Can I apply?",
        a: "Absolutely. We welcome students who can commit the required hours. Many of our successful engineers joined us during their final year of college."
      },
      {
        q: "What if I only know the basics of programming?",
        a: "That's perfectly fine. Basic programming knowledge (in any language) is sufficient. We'll teach you everything else through our structured learning program."
      },
      {
        q: "Is there an age limit for applicants?",
        a: "No age limit. We welcome anyone with the right attitude and willingness to learn, regardless of age or background."
      }
    ]
  },
  {
    category: "Training & Learning",
    questions: [
      {
        q: "Is training provided?",
        a: "Yes, comprehensive training is provided. Our structured learning program covers everything from fundamentals to production-level skills, guided by senior engineers."
      },
      {
        q: "How does the mentorship work?",
        a: "Each fresher is assigned to a senior engineer in a 1:4 mentor-to-junior ratio. You'll have daily interactions, weekly 1:1s, and constant code review feedback."
      },
      {
        q: "What technologies will I learn?",
        a: "Depends on your role—ML Engineers learn Python, ML frameworks, and data processing. Frontend developers learn React, CSS, and modern UI patterns. Backend developers learn APIs, databases, and server architecture."
      },
      {
        q: "How long does it take to become production-ready?",
        a: "Most freshers start contributing to real projects within 3-4 weeks and become fully production-ready within 3-4 months, depending on dedication and prior knowledge."
      }
    ]
  },
  {
    category: "Work Setup",
    questions: [
      {
        q: "Is this a remote position?",
        a: "Yes, most positions are fully remote or hybrid (your choice). You'll work with your team through video calls, chat, and collaborative tools."
      },
      {
        q: "What are the working hours?",
        a: "Standard full-time hours with flexibility. We focus on output and learning rather than strict time tracking, though availability during team overlap hours is expected."
      },
      {
        q: "Do I need any special equipment?",
        a: "A laptop with stable internet is sufficient to start. We'll guide you on any additional setup needed for your specific role."
      }
    ]
  },
  {
    category: "Selection Process",
    questions: [
      {
        q: "What does the selection process look like?",
        a: "1) Application screening, 2) Basic fundamentals assessment, 3) Technical interview (30-45 mins, virtual), 4) Mentor assignment. The entire process typically takes 1-2 weeks."
      },
      {
        q: "What's evaluated in the technical interview?",
        a: "We assess your foundational knowledge, problem-solving approach, and most importantly—your attitude toward learning. We're not looking for experts; we're looking for enthusiastic learners."
      },
      {
        q: "How quickly will I hear back after applying?",
        a: "We review applications on a rolling basis. Shortlisted candidates typically hear back within 5-7 business days."
      }
    ]
  }
];

const FAQ = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <HelpCircle className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Got Questions?</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Everything you need to know about working at NeuraForge Labs as a fresher.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {faqs.map((category) => (
              <div key={category.category} className="mb-10">
                <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  {category.category}
                </h2>
                <Accordion type="single" collapsible className="space-y-3">
                  {category.questions.map((faq, index) => (
                    <AccordionItem 
                      key={index} 
                      value={`${category.category}-${index}`}
                      className="bg-card border border-border/50 rounded-xl px-6 data-[state=open]:border-primary/30 transition-colors"
                    >
                      <AccordionTrigger className="text-left hover:no-underline py-4">
                        <span className="text-foreground font-medium pr-4">{faq.q}</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-4">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Still Have Questions?
            </h2>
            <p className="text-muted-foreground mb-8">
              If you didn't find what you were looking for, feel free to reach out to us 
              at <span className="text-primary">careers@neuraforge.ai</span>
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/careers">
                <Button variant="neon" size="lg">
                  View Open Positions
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/learning">
                <Button variant="outline" size="lg">
                  Learn About Our Program
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FAQ;
