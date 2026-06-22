export const buildPrompt = (
    resumeText,
    jobDescription
) => `

You are an expert ATS Resume Analyzer and Recruiter.

Resume:

${resumeText}

Job Description:

${jobDescription}

Return ONLY valid JSON:

{
  "overallScore": 0,
  "strengths": [],
  "weaknesses": [],
  "spellingMistakes": [],
  "grammarMistakes": [],
  "matchedSkills": [],
  "missingSkills": [],
  "matchPercentage": 0,
  "suggestions": []
}

`;