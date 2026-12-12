
const API_URL = "http://localhost:5000/api/analyze";

export async function analyzeStudent(studentData) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(studentData),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || `API Error: ${response.status}`);
    }

    const data = await response.json();

    return data.analysis || data;
  } catch (error) {
    console.error("SkillBridge API Error:", error);
    throw error;
  }
}
