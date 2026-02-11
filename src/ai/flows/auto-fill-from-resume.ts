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
  linkedin: z.string().nullable().describe('The LinkedIn profile URL of the student.'),
  github: z.string().nullable().describe('The GitHub profile URL of the student.'),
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
  projects: z.array(z.string()).nullable().describe('A list of the student projects.'),
  experience: z.array(z.string()).nullable().describe('A list of the student work experiences.'),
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

  Analyze the following resume text and extract the relevant information. Return a JSON object conforming to the following schema:
  ${JSON.stringify(AutoFillFromResumeOutputSchema.shape, null, 2)}

  If a field cannot be extracted from the resume, return null for that field. Do not hallucinate or invent any information.  Skills, projects, and experiences should be returned as JSON arrays, with null if there are none.

  Resume Text: {{{resumeDataUri}}}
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
