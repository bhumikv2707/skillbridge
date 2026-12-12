
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

async function analyzeStudent(profile) {
  const prompt = `
You are SkillBridge AI, an expert career mentor for engineering students.

Analyze this student profile:
${JSON.stringify(profile, null, 2)}

Generate personalized guidance for ALL engineering career fields.

Return ONLY valid JSON with these exact fields:

{
  "currentSkills": [
    {"skill": "C Programming", "level": "Beginner"}
  ],
  "missingSkills": [
    {"skill": "Embedded C", "reason": "Useful for embedded development"}
  ],
  "skillAssessment": [
    {"skill": "C Programming", "level": "Beginner", "status": "Current"},
    {"skill": "Embedded C", "level": "Not started", "status": "To Learn"}
  ],
  "roadmap": [
    {
      "step": 1,
      "title": "Learn Embedded C",
      "duration": "3 weeks",
      "description": "Learn the fundamentals.",
      "skills": ["C", "Embedded C"]
    }
  ],
  "projects": [
    {
      "title": "Smart Monitoring System",
      "description": "Build a beginner-friendly monitoring project.",
      "difficulty": "Beginner",
      "skills": ["C", "Embedded Systems"]
    }
  ],
  "recommendedCourses": [
    {
      "title": "Course name",
      "provider": "Provider",
      "topic": "Embedded Systems",
      "level": "Beginner",
      "url": null
    }
  ]
}

Rules:
- Personalize everything to the student's career goal.
- Do not assume skills the student has not reported.
- Make the roadmap realistic.
- Do not invent course URLs or providers. Use null when unverified.
- Return JSON only, without Markdown.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
    config: {
      responseMimeType: "application/json"
    }
  });

  return JSON.parse(response.text);
}

module.exports = { analyzeStudent };
