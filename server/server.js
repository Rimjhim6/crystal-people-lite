
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  "http://localhost:5173",
  process.env.https://crystal-people-lite-production.up.railway.app
].filter(Boolean);

app.use(cors({
  origin: allowedOrigins
}));

app.use(express.json());

if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY is missing from .env");
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

// Test backend
app.get("/", (req, res) => {
  res.json({
    message: "Crystal People AI Backend is running!"
  });
});

// AI Performance Analysis
app.post("/api/ai/analyze", async (req, res) => {
  try {
    const { employeeName, reviews } = req.body;

    if (!employeeName || typeof employeeName !== "string") {
      return res.status(400).json({
        error: "Employee name is required."
      });
    }

    if (!Array.isArray(reviews) || reviews.length === 0) {
      return res.status(400).json({
        error: "No review history found."
      });
    }

    const validReviews = reviews.every(review =>
      [review.output_quality, review.attendance, review.teamwork]
        .every(score =>
          Number.isInteger(score) &&
          score >= 1 &&
          score <= 5
        )
    );

    if (!validReviews) {
      return res.status(400).json({
        error: "Invalid review scores."
      });
    }

    const reviewHistory = reviews.map((review, index) => `
      Review ${index + 1}
      Month: ${review.review_month}
      Output Quality: ${review.output_quality}/5
      Attendance: ${review.attendance}/5
      Teamwork: ${review.teamwork}/5
      Feedback: ${review.comment || "No feedback"}
    `).join("\n");

    const prompt = `
      Analyse this employee's performance.

      Employee: ${employeeName}

      ${reviewHistory}

      Provide:
      1. Overall performance summary
      2. Key strengths
      3. Areas for improvement
      4. Output quality analysis
      5. Attendance analysis
      6. Teamwork analysis
      7. Performance trends
      8. Three practical recommendations
      9. Goals for next month

      Use only the supplied information.
      Be professional and constructive.
    `;

    const response = await ai.models.generateContent({
  model: "gemini-3.5-flash-lite",
  contents: prompt
});
    res.json({
      success: true,
      employeeName,
      insights: response.text
    });

  } catch (error) {
    console.error("Gemini API error:", error);

    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Start server

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

