import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

type WizardNavProps = {
  currentStep: number;
  onNext: () => void;
  onPrev: () => void;
  isLastStep: boolean;
};

export function WizardNav({ currentStep, onNext, onPrev, isLastStep }: WizardNavProps) {
  return (
    <div className="mt-8 flex justify-between">
      <Button
        type="button"
        variant="outline"
        onClick={onPrev}
        className={currentStep === 0 ? "invisible" : ""}
      >
        <ArrowLeft className="mr-2" />
        Previous
      </Button>

      <Button type="button" onClick={onNext}>
        {isLastStep ? (
          <>
            Confirm & Finish <Check className="ml-2" />
          </>
        ) : (
          <>
            Next <ArrowRight className="ml-2" />
          </>
        )}
      </Button>
    </div>
  );
}
