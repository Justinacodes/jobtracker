import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const model = 'gemini-2.5-flash';

export const analyzeResume = async (resumeText: string, jobDescription: string): Promise<string> => {
  const prompt = `
    Analyze the following resume in the context of this job description. 
    Provide a detailed analysis covering:
    1.  **Strengths & Alignment:** Highlight key skills, experiences, and qualifications that strongly align with the job requirements.
    2.  **Areas for Improvement:** Suggest specific areas where the resume could be tailored to better match the job description.
    3.  **Keyword Optimization:** List relevant keywords from the job description that are missing or could be emphasized more in the resume.
    
    Format the output using markdown for clarity and readability.

    ---
    **Resume:**
    ${resumeText}
    ---
    **Job Description:**
    ${jobDescription}
    ---
  `;

  try {
    const response = await ai.models.generateContent({ model, contents: prompt });
    return response.text;
  } catch (error) {
    console.error("Error analyzing resume:", error);
    return "An error occurred while analyzing the resume. Please check the console for details.";
  }
};

export const generateCoverLetter = async (resumeText: string, jobDescription: string, company: string, role: string): Promise<string> => {
  const prompt = `
    Generate a professional and compelling cover letter for the role of '${role}' at '${company}'. 
    Use the provided resume to highlight relevant experience and skills. The tone should be enthusiastic but professional.
    The generated cover letter should be well-structured and ready to use.

    ---
    **Job Description:**
    ${jobDescription}
    ---
    **Applicant's Resume for Context:**
    ${resumeText}
    ---
  `;

  try {
    const response = await ai.models.generateContent({ model, contents: prompt });
    return response.text;
  } catch (error) {
    console.error("Error generating cover letter:", error);
    return "An error occurred while generating the cover letter. Please check the console for details.";
  }
};

export const generateInterviewQuestions = async (jobDescription: string, role: string): Promise<string> => {
  const prompt = `
    Generate a list of 10 potential interview questions for the role of '${role}'. 
    Base the questions on the provided job description. 
    Include a mix of behavioral, technical, and situational questions. 
    For each question, provide a brief hint on what the interviewer is likely looking for. 
    Format the output using markdown.

    ---
    **Job Description:**
    ${jobDescription}
    ---
  `;

  try {
    const response = await ai.models.generateContent({ model, contents: prompt });
    return response.text;
  } catch (error) {
    console.error("Error generating interview questions:", error);
    return "An error occurred while generating interview questions. Please check the console for details.";
  }
};
