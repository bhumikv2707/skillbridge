const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { analyzeStudent } = require("./geminiService");

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "SkillBridge Backend is running!"
  });
});

// Student profile endpoint
// Student profile endpoint
app.post("/api/analyze", async (req, res) => {
  try {
    const studentProfile = req.body;

    if (
      !studentProfile.careerGoal ||
      !Array.isArray(studentProfile.currentSkills) ||
      !studentProfile.experience
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid student information"
      });
    }

    const result = await analyzeStudent(studentProfile);

    res.json({
      success: true,
      data: result
    });

  } catch (error) {
    console.error("Gemini API error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to generate career guidance"
    });
  }
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SkillBridge server running on port ${PORT}`);
});