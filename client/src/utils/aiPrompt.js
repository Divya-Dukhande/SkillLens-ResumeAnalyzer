export const buildPrompt = (
  resumeText,
  jobDescription = ""
) => `

You are an expert ATS Resume Analyzer and HR Recruiter.

Analyze the following resume.

Resume:

${resumeText}

Job Description:

${jobDescription}

Return ONLY valid JSON.

{
  "overallScore": 0,
  "summary": "",
  "strengths": [],
  "weaknesses": [],
  "grammarErrors": [],
  "spellingErrors": [],
  "matchedSkills": [],
  "missingSkills": [],
  "suggestions": []
}

Rules:

1. overallScore must be between 0 and 100.
2. summary should be 2-3 lines.
3. strengths should contain actual strengths found in resume.
4. weaknesses should contain actual weaknesses.
5. grammarErrors should contain grammar issues if found.
6. spellingErrors should contain spelling mistakes if found.
7. matchedSkills should contain skills matching the job description.
8. missingSkills should contain important JD skills missing from resume.
9. suggestions should contain practical improvement recommendations.
10. Return ONLY JSON. No explanation.

`;