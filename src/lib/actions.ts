
"use server";

import { autoFillFromResume } from "@/ai/flows/auto-fill-from-resume";
import { getMissingDataSuggestions, type MissingDataSuggestionsInput } from '@/ai/flows/missing-data-suggestions';
import { AiProfileSchema, convertAiProfileToFormState, type StudentProfile } from './schema';

export async function parseResumeAction(input: { resumeDataUri: string }) {
  try {
    const parsedData = await autoFillFromResume(input);
    const validationResult = AiProfileSchema.safeParse(parsedData);
    
    if (!validationResult.success) {
      console.error("AI output validation failed:", validationResult.error);
      return { success: false, error: "AI returned data in an unexpected format." };
    }

    const formState = convertAiProfileToFormState(validationResult.data);
    return { success: true, data: formState };
  } catch (error) {
    console.error("Error parsing resume:", error);
    return { success: false, error: "An unexpected error occurred while parsing the resume." };
  }
}

function prepareSuggestionsInput(profile: StudentProfile): MissingDataSuggestionsInput {
    // The suggestion AI has a different, more structured schema. We adapt our form data to fit it.
    return {
        fullName: profile.fullName,
        email: profile.email,
        phone: profile.phone,
        linkedin: profile.linkedin,
        github: profile.github,
        bio: profile.bio,
        education: [
            profile.education.tenthGrade,
            profile.education.twelfthGrade,
            profile.education.college,
        ].filter((e): e is string => !!e).map(e => ({ institution: e, degree: '', startDate: '' })), // Only send non-empty strings
        skills: profile.skills,
        projects: profile.projects?.map(p => ({ name: p.value, description: p.value })),
        experience: profile.experience?.map(e => ({ title: e.value, company: '', startDate: '', description: e.value })),
    };
}

export async function getSuggestionsAction(profile: StudentProfile) {
    try {
        const input = prepareSuggestionsInput(profile);
        const suggestions = await getMissingDataSuggestions(input);
        return { success: true, data: suggestions };
    } catch (error) {
        console.error("Error getting suggestions:", error);
        return { success: false, error: "Failed to get AI suggestions." };
    }
}
