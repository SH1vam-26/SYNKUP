import { z } from 'zod';

// This is the structure we get from the AI flow
export const AiProfileSchema = z.object({
  fullName: z.string().nullable(),
  email: z.string().nullable(),
  phone: z.string().nullable(),
  linkedin: z.string().url().nullable(),
  github: z.string().url().nullable(),
  bio: z.string().nullable(),
  education: z.object({
    tenthGrade: z.string().nullable(),
    twelfthGrade: z.string().nullable(),
    college: z.string().nullable(),
  }).nullable(),
  skills: z.array(z.string()).nullable(),
  projects: z
    .array(
      z.object({
        name: z.string(),
        description: z.string().optional(),
      })
    )
    .nullable(),
  experience: z
    .array(
      z.object({
        title: z.string(),
        company: z.string(),
        description: z.string(),
      })
    )
    .nullable(),
});

type AiProfile = z.infer<typeof AiProfileSchema>;

// Schemas for individual form steps for validation with react-hook-form
export const PersonalDetailsSchema = z.object({
  fullName: z.string().min(1, "Full name is required."),
  email: z.string().email("Invalid email address."),
  phone: z.string().optional(),
  linkedin: z.string().url("Invalid URL, please include http(s)://").optional().or(z.literal('')),
  github: z.string().url("Invalid URL, please include http(s)://").optional().or(z.literal('')),
  bio: z.string().max(500, "Bio should be less than 500 characters.").optional(),
});

export const EducationSchema = z.object({
    tenthGrade: z.string().optional(),
    twelfthGrade: z.string().optional(),
    college: z.string().optional(),
});

export const SkillsSchema = z.object({
  skills: z.array(z.string()).optional(),
});

export const ProjectsSchema = z.object({
  projects: z.array(z.object({ value: z.string().min(1, "Project description cannot be empty.") })).optional(),
});

export const ExperienceSchema = z.object({
  experience: z.array(z.object({ value: z.string().min(1, "Experience description cannot be empty.") })).optional(),
});

export const SkillsProjectsSchema = z.object({ ...SkillsSchema.shape, ...ProjectsSchema.shape });

export const StudentProfileSchema = PersonalDetailsSchema.extend({
  education: EducationSchema,
  skills: SkillsSchema.shape.skills,
  projects: ProjectsSchema.shape.projects,
  experience: ExperienceSchema.shape.experience,
});


// This is the composite type for our form's state
export type StudentProfile = z.infer<typeof StudentProfileSchema>;

// Default empty state for initializing the form
export const emptyProfile: StudentProfile = {
  fullName: '',
  email: '',
  phone: '',
  linkedin: '',
  github: '',
  bio: '',
  education: {
    tenthGrade: '',
    twelfthGrade: '',
    college: '',
  },
  skills: [],
  projects: [],
  experience: [],
};

// Converts the nullable, flat-array structure from the AI to the object-array structure for the form
export function convertAiProfileToFormState(aiProfile: AiProfile): StudentProfile {
    return {
        fullName: aiProfile.fullName ?? '',
        email: aiProfile.email ?? '',
        phone: aiProfile.phone ?? '',
        linkedin: aiProfile.linkedin ?? '',
        github: aiProfile.github ?? '',
        bio: aiProfile.bio ?? '',
        education: {
            tenthGrade: aiProfile.education?.tenthGrade ?? '',
            twelfthGrade: aiProfile.education?.twelfthGrade ?? '',
            college: aiProfile.education?.college ?? '',
        },
        skills: aiProfile.skills ?? [],
        projects: aiProfile.projects?.map(p => ({ value: [p.name, p.description].filter(Boolean).join(': ') })).filter(p => p.value) ?? [],
        experience: aiProfile.experience?.map(e => ({ value: [e.title && e.company ? `${e.title} at ${e.company}`: e.title, e.description].filter(Boolean).join('. ') })).filter(e => e.value) ?? [],
    };
}
