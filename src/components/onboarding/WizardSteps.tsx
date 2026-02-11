"use client";
import { cn } from "@/lib/utils";

type WizardStepsProps = {
  steps: { id: string; title: string }[];
  currentStep: number;
};

export function WizardSteps({ steps, currentStep }: WizardStepsProps) {
  return (
    <div className="flex items-center justify-center">
      <ol className="flex items-center w-full max-w-2xl">
        {steps.map((step, index) => {
          const isCompleted = currentStep > index;
          const isCurrent = currentStep === index;
          const isLast = index === steps.length - 1;

          return (
            <li
              key={step.id}
              className={cn("relative flex w-full items-center", {
                "text-primary": isCompleted,
              })}
            >
              <div className="flex items-center">
                <div
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2",
                    isCompleted ? "border-primary bg-primary text-primary-foreground" :
                    isCurrent ? "border-primary bg-primary/10 text-primary" : 
                    "border-border bg-card"
                  )}
                >
                  {isCompleted ? (
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" />
                    </svg>
                  ) : (
                    <span className={cn("font-medium", isCurrent && "font-bold")}>{index + 1}</span>
                  )}
                </div>
                <div className="absolute left-0 top-1/2 ml-12 hidden -translate-y-1/2 md:block">
                  <h3 className={cn("font-medium leading-tight", isCurrent && "font-bold text-primary")}>
                    {step.title}
                  </h3>
                </div>
              </div>
              {!isLast && (
                <div className={cn(
                  "flex-auto border-t-2 transition duration-500 ease-in-out",
                  isCompleted ? "border-primary" : "border-border"
                )}></div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
