"use client";
import { DynamicFieldArray } from '../DynamicFieldArray';

export default function ExperienceStep() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold font-headline">Work Experience</h2>
        <p className="text-muted-foreground">List your internships or full-time roles. Describe your responsibilities and achievements.</p>
      </div>
      <DynamicFieldArray
        name="experience"
        label="Experiences"
        placeholder="e.g., Software Engineer Intern at Google"
      />
    </div>
  );
}
