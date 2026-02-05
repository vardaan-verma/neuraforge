import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  MapPin, 
  Clock, 
  Briefcase, 
  ChevronRight,
  CheckCircle2,
  GraduationCap,
  Wrench
} from "lucide-react";
import { JobPosition } from "@/data/jobPositions";

interface JobCardProps {
  job: JobPosition;
}

const JobCard = ({ job }: JobCardProps) => {
  const Icon = job.icon;
  
  return (
    <div className="bg-card border border-border/50 rounded-2xl overflow-hidden hover:border-primary/30 transition-all duration-300">
      {/* Job Header */}
      <div className="p-6 md:p-8 border-b border-border/50">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-primary/10 text-primary">
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {job.badges.map((badge, index) => (
                  <span 
                    key={badge}
                    className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      index === 0 
                        ? "bg-primary/20 text-primary" 
                        : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {badge}
                  </span>
                ))}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">
                {job.title}
              </h3>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Briefcase className="h-4 w-4" />
                  <span>{job.experience}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{job.type}</span>
                </div>
              </div>
            </div>
          </div>
           <Link to={`/register?position=${job.id}`}>
            <Button variant="hero" size="lg">
              Apply Now
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Job Details */}
      <div className="p-6 md:p-8 grid md:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Who Can Apply */}
          <div>
            <h4 className="text-base font-semibold text-foreground mb-3 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              Who Can Apply
            </h4>
            <ul className="space-y-2">
              {job.whoCanApply.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <ChevronRight className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies (if available) */}
          {job.technologies && (
            <div>
              <h4 className="text-base font-semibold text-foreground mb-3 flex items-center gap-2">
                <Wrench className="h-5 w-5 text-primary" />
                Technologies Introduced
              </h4>
              <div className="flex flex-wrap gap-2">
                {job.technologies.map((tech) => (
                  <span 
                    key={tech}
                    className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* What You'll Learn */}
          <div>
            <h4 className="text-base font-semibold text-foreground mb-3 flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              What You'll Learn
            </h4>
            <ul className="space-y-2">
              {job.whatYouLearn.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <ChevronRight className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Mentorship */}
          <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
            <div className="text-sm font-medium text-primary mb-1">Mentorship</div>
            <div className="text-sm text-foreground">{job.mentorship}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
