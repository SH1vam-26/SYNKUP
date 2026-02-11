'use server';

/**
 * @fileOverview Provides AI-powered suggestions for potentially missing data in a student profile.
 *
 * - getMissingDataSuggestions - A function that takes a student profile and returns suggestions for missing information.
 * - MissingDataSuggestionsInput - The input type for the getMissingDataSuggestions function, representing the student profile.
 * - MissingDataSuggestionsOutput - The output type for the getMissingDataSuggestions function, containing suggestions for each field.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MissingDataSuggestionsInputSchema = z.object({
  fullName: z.string().optional().describe('The student\'s full name.'),
  email: z.string().email().optional().describe('The student\'s email address.'),
  phone: z.string().optional().describe('The student\'s phone number.'),
  linkedin: z.string().url().optional().describe('The student\'s LinkedIn profile URL.'),
  github: z.string().url().optional().describe('The student\'s GitHub profile URL.'),
  bio: z.string().optional().describe('A short biography of the student.'),
  education: z
    .array(
      z.object({
        institution: z.string().describe('The name of the educational institution.'),
        degree: z.string().describe('The degree obtained.'),
        startDate: z.string().describe('The start date of the education.'),
        endDate: z.string().optional().describe('The end date of the education, if applicable.'),
      })
    )
    .optional()
    .describe('The student\'s educational history.'),
  skills: z.array(z.string()).optional().describe('A list of the student\'s skills.'),
  projects:
    z
      .array(
        z.object({
          name: z.string().describe('The name of the project.'),
          description: z.string().describe('A description of the project.'),
        })
      )
      .optional()
      .describe('A list of the student\'s projects.'),
  experience:
    z
      .array(
        z.object({
          title: z.string().describe('The job title.'),
          company: z.string().describe('The company name.'),
          startDate: z.string().describe('The start date of the job.'),
          endDate: z.string().optional().describe('The end date of the job, if applicable.'),
          description: z.string().describe('A description of the job.'),
        })
      )
      .optional()
      .describe('The student\'s work experience.'),
});
export type MissingDataSuggestionsInput = z.infer<typeof MissingDataSuggestionsInputSchema>;

const MissingDataSuggestionsOutputSchema = z.object({
  fullName: z.string().optional().describe('Suggestion for the student\'s full name.'),
  email: z.string().optional().describe('Suggestion for the student\'s email address.'),
  phone: z.string().optional().describe('Suggestion for the student\'s phone number.'),
  linkedin: z.string().optional().describe('Suggestion for the student\'s LinkedIn profile URL.'),
  github: z.string().optional().describe('Suggestion for the student\'s GitHub profile URL.'),
  bio: z.string().optional().describe('Suggestion for the student\'s biography.'),
  education: z
    .array(z.string())
    .optional()
    .describe('Suggestions for missing education details, as a list of strings.'),
  skills: z.array(z.string()).optional().describe('Suggestions for missing skills, as a list of skills.'),
  projects: z
    .array(z.string())
    .optional()
    .describe('Suggestions for missing projects, as a list of project names.'),
  experience: z
    .array(z.string())
    .optional()
    .describe('Suggestions for missing work experiences, as a list of job titles.'),
});
export type MissingDataSuggestionsOutput = z.infer<typeof MissingDataSuggestionsOutputSchema>;

export async function getMissingDataSuggestions(
  input: MissingDataSuggestionsInput
): Promise<MissingDataSuggestionsOutput> {
  return missingDataSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'missingDataSuggestionsPrompt',
  input: {schema: MissingDataSuggestionsInputSchema},
  output: {schema: MissingDataSuggestionsOutputSchema},
  prompt: `You are an AI assistant that analyzes student profiles and suggests potentially missing information.

  Given the following student profile data, identify any fields that seem incomplete or are missing altogether.
  Provide suggestions for what the student could add to make their profile more complete and compelling. Return null for fields that seem complete.

  Here's the student profile data:
  Full Name: {{{fullName}}}
  Email: {{{email}}}
  Phone: {{{phone}}}
  LinkedIn: {{{linkedin}}}
  GitHub: {{{github}}}
  Bio: {{{bio}}}
  Education: {{#each education}}{{{institution}}}, {{{degree}}} ({{{startDate}}} - {{{endDate}}}) {{/each}}
  Skills: {{#each skills}}{{{this}}}, {{/each}}
  Projects: {{#each projects}}{{{name}}}: {{{description}}} {{/each}}
  Experience: {{#each experience}}{{{title}}} at {{{company}}} ({{{startDate}}} - {{{endDate}}}): {{{description}}} {{/each}}

  Provide suggestions for each field, or null if the field seems complete, in JSON format:
  {
    "fullName": <suggestion or null>,
    "email": <suggestion or null>,
    "phone": <suggestion or null>,
    "linkedin": <suggestion or null>,
    "github": <suggestion or null>,
    "bio": <suggestion or null>,
    "education": <suggestion or null>,
    "skills": <suggestion or null>,
    "projects": <suggestion or null>,
    "experience": <suggestion or null>
  }`,
});

const missingDataSuggestionsFlow = ai.defineFlow(
  {
    name: 'missingDataSuggestionsFlow',
    inputSchema: MissingDataSuggestionsInputSchema,
    outputSchema: MissingDataSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
