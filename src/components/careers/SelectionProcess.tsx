import { Users } from "lucide-react";

interface SelectionStep {
  step: number;
  title: string;
  description: string;
}

interface SelectionProcessProps {
  steps: SelectionStep[];
}

const SelectionProcess = ({ steps }: SelectionProcessProps) => {
  return (
    <div className="bg-card border border-border/50 rounded-2xl p-6 md:p-8">
      <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
        <Users className="h-5 w-5 text-primary" />
        Selection Process (For All Roles)
      </h3>
      
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((step, index) => (
          <div 
            key={step.step}
            className="relative"
          >
            {/* Connector line for larger screens */}
            {index < steps.length - 1 && (
              <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-primary/20 z-0" 
                   style={{ width: 'calc(100% - 2rem)' }} />
            )}
            
            <div className="relative z-10 p-4 rounded-xl bg-secondary/50 hover:bg-secondary/70 transition-colors">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                  {step.step}
                </div>
                <div className="text-xs font-medium text-primary">Step {step.step}</div>
              </div>
              <div className="font-semibold text-foreground text-sm mb-1">{step.title}</div>
              <p className="text-xs text-muted-foreground">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SelectionProcess;
