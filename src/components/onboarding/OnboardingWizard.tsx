"use client";

import { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { StudentProfileSchema, type StudentProfile } from '@/lib/schema';
import { WizardSteps } from './WizardSteps';
import { WizardNav } from './WizardNav';

import PersonalDetailsStep from './form-steps/PersonalDetailsStep';
import EducationStep from './form-steps/EducationStep';
import SkillsProjectsStep from './form-steps/SkillsProjectsStep';
import ExperienceStep from './form-steps/ExperienceStep';
import ReviewStep from './form-steps/ReviewStep';
import SuccessStep from './form-steps/SuccessStep';
import { useToast } from '@/hooks/use-toast';
import { PersonalDetailsSchema, EducationSchema, SkillsSchema, ProjectsSchema, ExperienceSchema } from '@/lib/schema';
import type { ZodType, z } from 'zod';

const steps = [
  { id: 'personal', title: 'Personal Details', schema: PersonalDetailsSchema },
  { id: 'education', title: 'Education', schema: EducationSchema },
  { id: 'skills-projects', title: 'Skills & Projects', schema: z.object({ ...SkillsSchema.shape, ...ProjectsSchema.shape }) },
  { id: 'experience', title: 'Experience', schema: ExperienceSchema },
  { id: 'review', title: 'Review & Confirm', schema: z.object({}) },
];

type OnboardingWizardProps = {
  initialProfile: StudentProfile;
  mode: 'manual' | 'ai';
};

export function OnboardingWizard({ initialProfile, mode }: OnboardingWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const { toast } = useToast();
  
  const methods = useForm<StudentProfile>({
    resolver: zodResolver(StudentProfileSchema),
    defaultValues: initialProfile,
    mode: 'onTouched',
  });

  const handleNext = async () => {
    const currentSchema = steps[currentStep].schema as ZodType<any>;
    const fieldsToValidate = Object.keys(currentSchema.shape);
    const isValid = await methods.trigger(fieldsToValidate as (keyof StudentProfile)[]);

    if (isValid) {
      setCurrentStep(prev => prev + 1);
    } else {
      toast({ variant: 'destructive', title: 'Please fix the errors on this page before continuing.' });
    }
    window.scrollTo(0,0);
  };

  const handlePrev = () => {
    setCurrentStep(prev => prev - 1);
    window.scrollTo(0,0);
  };
  
  const handleFinalSubmit = () => {
    setCurrentStep(prev => prev + 1);
    console.log("Final Profile:", methods.getValues());
    localStorage.removeItem('aetherfolio-profile');
    localStorage.removeItem('aetherfolio-mode');
    window.scrollTo(0,0);
  };

  const stepComponents = [
    <PersonalDetailsStep key="personal" />,
    <EducationStep key="education" mode={mode} wasAiFilled={!!initialProfile.education.college || !!initialProfile.education.tenthGrade || !!initialProfile.education.twelfthGrade} />,
    <SkillsProjectsStep key="skills-projects" />,
    <ExperienceStep key="experience" />,
    <ReviewStep key="review" />,
    <SuccessStep key="success" />,
  ];
  
  const isLastFormStep = currentStep === steps.length - 1;
  const isSuccessStep = currentStep === steps.length;
  
  return (
    <FormProvider {...methods}>
      <div className="w-full max-w-4xl mx-auto">
        {!isSuccessStep && <WizardSteps steps={steps} currentStep={currentStep} />}
        
        <div className="mt-8 bg-card p-6 md:p-10 rounded-lg shadow-lg border min-h-[400px]">
            <form onSubmit={methods.handleSubmit(handleFinalSubmit)}>
                {stepComponents[currentStep]}
            </form>
        </div>

        {!isSuccessStep && (
          <WizardNav
            currentStep={currentStep}
            onNext={isLastFormStep ? handleFinalSubmit : handleNext}
            onPrev={handlePrev}
            isLastStep={isLastFormStep}
          />
        )}
      </div>
    </FormProvider>
  );
}
