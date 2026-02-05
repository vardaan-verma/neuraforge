import { 
  MapPin, 
  Clock, 
  Briefcase, 
  ChevronRight,
  Brain,
  Database,
  Code,
  Server,
  GraduationCap,
  Users,
  CheckCircle2
} from "lucide-react";
import JobCard from "@/components/careers/JobCard";

export interface JobPosition {
  id: string;
  title: string;
  type: string;
  location: string;
  experience: string;
  badges: string[];
  icon: React.ComponentType<{ className?: string }>;
  whoCanApply: string[];
  whatYouLearn: string[];
  technologies?: string[];
  mentorship: string;
}

export const jobPositions: JobPosition[] = [
  {
    id: "ml-engineer",
    title: "Machine Learning Engineer – Fresher / Intern",
    type: "Full-time",
    location: "Remote / Hybrid",
    experience: "0–1 years",
    badges: ["Hiring Now", "Beginner Friendly"],
    icon: Brain,
    whoCanApply: [
      "Students or fresh graduates",
      "Beginners learning Machine Learning",
      "Basic Python knowledge is sufficient"
    ],
    whatYouLearn: [
      "Python for ML development",
      "Data preprocessing techniques",
      "Model training & evaluation",
      "Working with senior ML engineers"
    ],
    mentorship: "Direct guidance from senior ML professionals"
  },
  {
    id: "database-engineer",
    title: "Junior Database Engineer / Data Management Intern",
    type: "Full-time",
    location: "Remote",
    experience: "0–1 years",
    badges: ["Remote Friendly", "Training Provided"],
    icon: Database,
    whoCanApply: [
      "Beginners interested in databases & data systems",
      "No production experience required",
      "Basic SQL knowledge helpful but not mandatory"
    ],
    whatYouLearn: [
      "SQL fundamentals",
      "Database design basics",
      "Data normalization",
      "Working with real application data"
    ],
    technologies: ["MySQL", "PostgreSQL", "Basic data optimization", "Query performance"],
    mentorship: "Paired with senior database architects"
  },
  {
    id: "frontend-developer",
    title: "Frontend Developer – Junior / Trainee",
    type: "Full-time",
    location: "Remote / Hybrid",
    experience: "0–1 years",
    badges: ["Beginner Friendly", "React Training"],
    icon: Code,
    whoCanApply: [
      "Beginners in HTML, CSS, JavaScript",
      "Students building their first projects",
      "Self-taught developers welcome"
    ],
    whatYouLearn: [
      "UI development from scratch",
      "Responsive design principles",
      "Collaboration with backend teams",
      "Real product UI workflows"
    ],
    technologies: ["HTML", "CSS", "JavaScript", "React (training provided)"],
    mentorship: "Mentored by senior frontend engineers"
  },
  {
    id: "backend-developer",
    title: "Backend Developer – Junior / Trainee",
    type: "Full-time",
    location: "Remote",
    experience: "0–1 years",
    badges: ["Remote Friendly", "Mentorship Program"],
    icon: Server,
    whoCanApply: [
      "Beginners learning backend concepts",
      "Basic programming knowledge is enough",
      "Interest in APIs and server-side development"
    ],
    whatYouLearn: [
      "API development",
      "Backend logic & architecture",
      "Database integration",
      "Secure backend practices"
    ],
    technologies: ["Node.js / Python", "REST APIs", "Databases", "Authentication basics"],
    mentorship: "Guided by senior backend architects"
  }
];

export const selectionProcess = [
  {
    step: 1,
    title: "Application Screening",
    description: "Initial review of your profile and enthusiasm to learn"
  },
  {
    step: 2,
    title: "Fundamentals Assessment",
    description: "Basic evaluation of your foundational knowledge"
  },
  {
    step: 3,
    title: "Technical Interview (Virtual)",
    description: "30-45 minute interview with our engineering team"
  },
  {
    step: 4,
    title: "Mentor Assignment",
    description: "Get paired with a senior engineer to begin your journey"
  }
];

export default jobPositions;
