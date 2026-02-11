"use client";

import { TagInput } from '../TagInput';
import { DynamicFieldArray } from '../DynamicFieldArray';
import { Separator } from '@/components/ui/separator';

export default function SkillsProjectsStep() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold font-headline">Skills & Projects</h2>
        <p className="text-muted-foreground">Showcase your technical abilities and the projects you're proud of.</p>
      </div>
      
      <TagInput name="skills" label="Skills" />

      <Separator className="my-8" />
      
      <DynamicFieldArray
        name="projects"
        label="Projects"
        placeholder="e.g., Developed a full-stack e-commerce website using React and Node.js"
      />
    </div>
  );
}
