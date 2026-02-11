'use server';

/**
 * @fileOverview An AI agent that extracts student profile information from a resume.
 *
 * - autoFillFromResume - A function that handles the resume parsing and profile auto-filling process.
 * - AutoFillFromResumeInput - The input type for the autoFillFromResume function.
 * - AutoFillFromResumeOutput - The return type for the autoFillFromResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutoFillFromResumeInputSchema = z.object({
  resumeDataUri: z
    .string()
    .describe(
      "The resume file, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AutoFillFromResumeInput = z.infer<typeof AutoFillFromResumeInputSchema>;

const AutoFillFromResumeOutputSchema = z.object({
  fullName: z.string().nullable().describe('The full name of the student.'),
  email: z.string().nullable().describe('The email address of the student.'),
  phone: z.string().nullable().describe('The phone number of the student.'),
  linkedin: z.string().url().nullable().describe('The LinkedIn profile URL of the student. Must be a full URL.'),
  github: z.string().url().nullable().describe('The GitHub profile URL of the student. Must be a full URL.'),
  bio: z.string().nullable().describe('A brief biography of the student.'),
  education: z
    .object({
      tenthGrade: z.string().nullable().describe('Details of 10th grade education.'),
      twelfthGrade: z.string().nullable().describe('Details of 12th grade education.'),
      college: z.string().nullable().describe('Details of college education.'),
    })
    .nullable()
    .describe('The education details of the student.'),
  skills: z.array(z.string()).nullable().describe('A list of the student skills.'),
  projects: z
    .array(
      z.object({
        name: z.string().describe('The name or title of the project.'),
        description: z.string().describe('A comma-separated list of the key technologies used in the project.'),
      })
    )
    .nullable()
    .describe('A list of projects. For each project, extract its name and a description of technologies used.'),
  experience: z
    .array(
      z.object({
        title: z.string().describe('The job title or position.'),
        company: z.string().describe('The name of the company.'),
        description: z.string().describe('A brief description of the roles and responsibilities in this position.'),
      })
    )
    .nullable()
    .describe('A list of work experiences. For each experience, extract the title, company, and a description of the role.'),
});
export type AutoFillFromResumeOutput = z.infer<typeof AutoFillFromResumeOutputSchema>;

export async function autoFillFromResume(input: AutoFillFromResumeInput): Promise<AutoFillFromResumeOutput> {
  return autoFillFromResumeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'autoFillFromResumePrompt',
  input: {schema: AutoFillFromResumeInputSchema},
  output: {schema: AutoFillFromResumeOutputSchema},
  prompt: `You are an expert resume parser, tasked with extracting information to pre-fill a student profile.

  Analyze the following resume and extract the relevant information based on the schema.

  - If a field cannot be extracted from the resume, return null for that field. Do not hallucinate or invent any information.
  - For LinkedIn and GitHub, if you find a URL, it must be a complete and valid URL including the protocol (http or https).
  - For \`projects\` and \`experience\`, if you cannot find any, return an empty array \`[]\` or null.
  - For \`experience\`, extract each role as a separate object. Include the title, company, and a summary of responsibilities/achievements.
  - For \`projects\`, extract each project as a separate object. Include the project name and, for the description, create a comma-separated list of the key technologies used (e.g., "React, Node.js, Firebase"). Do not include a long summary.

  Resume: {{media url=resumeDataUri}}
  `,
});

const autoFillFromResumeFlow = ai.defineFlow(
  {
    name: 'autoFillFromResumeFlow',
    inputSchema: AutoFillFromResumeInputSchema,
    outputSchema: AutoFillFromResumeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
