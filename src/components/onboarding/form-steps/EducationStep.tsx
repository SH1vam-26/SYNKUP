"use client";
import { useFormContext } from 'react-hook-form';
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info } from "lucide-react";

type EducationStepProps = {
  mode: 'manual' | 'ai';
  wasAiFilled: boolean;
};

export default function EducationStep({ mode, wasAiFilled }: EducationStepProps) {
  const { control, getValues } = useFormContext();
  const education = getValues('education');
  
  const showBanner = mode === 'ai' && !wasAiFilled;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold font-headline">Education History</h2>
        <p className="text-muted-foreground">Tell us about your academic background.</p>
      </div>

      {showBanner && (
        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>We couldn't find your education details!</AlertTitle>
          <AlertDescription>
            No worries. You can add your 10th grade, 12th grade, and college details manually below.
          </AlertDescription>
        </Alert>
      )}

      <Accordion type="multiple" defaultValue={['college']} className="w-full">
        <AccordionItem value="college">
          <AccordionTrigger>College / University</AccordionTrigger>
          <AccordionContent>
            <FormField
              control={control}
              name="education.college"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Institution, Degree, and Year</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., B.Tech in Computer Science, XYZ University, 2020-2024" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="twelfth">
          <AccordionTrigger>12th Grade / High School</AccordionTrigger>
          <AccordionContent>
            <FormField
              control={control}
              name="education.twelfthGrade"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>School, Board, and Year</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., ABC Public School, CBSE, 2020" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="tenth">
          <AccordionTrigger>10th Grade</AccordionTrigger>
          <AccordionContent>
            <FormField
              control={control}
              name="education.tenthGrade"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>School, Board, and Year</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., ABC Public School, CBSE, 2018" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
