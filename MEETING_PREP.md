# SYNKUP: Meeting Prep Guide

Here are some talking points to help you explain the SYNKUP application to your boss.

---

## 1. The Elevator Pitch (What is it?)

"SYNKUP is an AI-powered portfolio builder designed for students. It solves the tedious problem of manually creating a professional profile by using AI to intelligently parse a resume and auto-fill the required information in seconds. It also acts as an AI career assistant by suggesting improvements to make the student's profile stronger."

---

## 2. The Application Workflow (How does it work?)

This is the user's journey from start to finish:

1.  **Homepage**: The user is welcomed and given two choices: build their profile manually or get help from AI by uploading a resume.
2.  **AI-Powered Path**:
    *   The user uploads their PDF resume.
    *   The resume is sent to our backend, which uses **Genkit** to talk to Google's **Gemini AI model**.
    *   The AI is given specific instructions to read the resume and extract key information (name, email, skills, projects, experience) into a structured format.
    *   The application receives this data and uses it to pre-fill the fields in the onboarding wizard.
3.  **Onboarding Wizard**: This is a multi-step form where the user provides their information.
    *   **Step 1: Personal Details**: Basic contact info.
    *   **Step 2: Education**: Academic history.
    *   **Step 3: Skills & Projects**: Technical skills and project details.
    *   **Step 4: Experience**: Internships or jobs.
    *   **Step 5: Review & Confirm**: The user sees a summary of their entire profile.
4.  **AI Suggestions**: On the "Review" step, a second AI process kicks in.
    *   The user's current profile data is sent back to the **Gemini AI model**.
    *   The AI analyzes the profile for any gaps or potential improvements (e.g., "You listed React as a skill, but have no projects that use it. Consider adding one.").
    *   These suggestions appear as tooltips to guide the user.
5.  **Finish**: The user confirms their profile, and the process is complete.

---

## 3. The Tech Stack (What does what?)

Here’s a breakdown of the technologies used and their roles:

*   **Next.js (with React)**: This is the core framework for the entire application. It handles both the user interface (what you see in the browser) and the server-side logic. We use its latest features, like the App Router, to make the app fast and efficient.

*   **TypeScript**: We use this to write safer JavaScript code. It helps us catch errors early and makes the codebase much easier to maintain as it grows.

*   **ShadCN UI & Tailwind CSS**: This is our toolkit for the user interface.
    *   **ShadCN** provides a set of pre-built, accessible UI components (like buttons, forms, and cards).
    *   **Tailwind CSS** is used for all the styling, allowing us to rapidly build a clean, modern design—like the new orange and white theme.

*   **Genkit (The AI Engine)**: This is the framework from Google that powers our AI features. It's the bridge between our application and the powerful Gemini AI model.
    *   We have defined two AI "flows" using Genkit: one for parsing resumes and another for providing profile suggestions. Genkit makes it easy to manage the prompts and ensure the AI returns data in a structured way.

*   **Zod**: This is our data validation library. It's crucial for security and stability. We use Zod to define the "shape" of the data we expect from the AI and from user form submissions. If the data doesn't match, Zod flags it, preventing errors.

*   **React Hook Form**: This library manages the state and validation of our complex, multi-step onboarding form, making the user experience smooth and responsive.

Good luck with your meeting! You've got this. Let me know if you need any other help.