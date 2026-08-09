
// ============================================================
// geminiService.js
// VoiceLearn AI - Gemini AI Service
// ============================================================

import { GoogleGenAI } from "@google/genai";

// ============================================================
// API KEY
// ============================================================

const API_KEY =
  import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  console.error(
    "❌ Gemini API Key is missing!"
  );
} else {
  console.log(
    "Gemini API Key: Loaded ✅"
  );
}

// ============================================================
// GEMINI CLIENT
// ============================================================

const ai = new GoogleGenAI({
  apiKey: API_KEY,
});

// ============================================================
// MODEL
// ============================================================

const MODEL = "gemini-3.5-flash";

// ============================================================
// COMMON GEMINI CALL
// ============================================================

async function askGemini(prompt) {
  if (!API_KEY) {
    throw new Error(
      "Gemini API key is missing."
    );
  }

  try {
    const response =
      await ai.models.generateContent({
        model: MODEL,
        contents: prompt,
      });

    const text = response.text;

    if (!text) {
      throw new Error(
        "Gemini returned an empty response."
      );
    }

    return text.trim();
  } catch (error) {
    console.error(
      "❌ Gemini API Error:",
      error
    );

    throw error;
  }
}

// ============================================================
// CLEAN GEMINI JSON
// ============================================================

function cleanJson(text) {
  if (!text) {
    throw new Error(
      "Empty Gemini response."
    );
  }

  let cleaned = text.trim();

  // Remove markdown code fences
  cleaned = cleaned
    .replace(/```json/gi, "")
    .replace(/```javascript/gi, "")
    .replace(/```/g, "")
    .trim();

  // Find first JSON object
  const firstBrace =
    cleaned.indexOf("{");

  const lastBrace =
    cleaned.lastIndexOf("}");

  if (
    firstBrace !== -1 &&
    lastBrace !== -1
  ) {
    cleaned = cleaned.substring(
      firstBrace,
      lastBrace + 1
    );
  }

  return cleaned;
}

// ============================================================
// GENERATE INTERVIEW QUESTION
// ============================================================

export async function generateInterviewQuestion(
  data = {}
) {
  // ----------------------------------------------------------
  // Support object format from InterviewPractice.jsx
  // ----------------------------------------------------------

  const questionNumber =
    data.questionNumber || 1;

  const previousQuestions =
    Array.isArray(
      data.previousQuestions
    )
      ? data.previousQuestions
      : [];

  const previousAnswer =
    data.previousAnswer || "";

  const previousText =
    previousQuestions.length > 0
      ? previousQuestions.join("\n")
      : "No previous questions.";

  const prompt = `
You are an AI interviewer for a B.Tech Computer Science student.

Conduct a realistic job interview for a fresher.

This is interview question number ${questionNumber}.

Ask exactly ONE interview question.

The question should be suitable for a B.Tech Computer Science fresher.

Cover different areas throughout the interview, such as:

- Tell me about yourself
- Academic background
- Strengths
- Weaknesses
- Projects
- Technical skills
- Python
- C
- DBMS
- OOP
- Problem solving
- Teamwork
- Challenges
- Career goals
- Situational questions

Do NOT repeat any previous question.

Previous questions:
${previousText}

Previous answer:
${previousAnswer || "No previous answer."}

Important instructions:

Return ONLY the question text.

Do not return JSON.
Do not use markdown.
Do not add explanations.
Do not number the question.
`;

  try {
    const text =
      await askGemini(prompt);

    return text
      .replace(/^["']|["']$/g, "")
      .trim();
  } catch (error) {
    console.error(
      "❌ Gemini Question Error:",
      error
    );

    // Fallback questions
    const fallbackQuestions = [
      "Tell me about yourself and your academic background.",
      "What are your strengths and how do they help you as a Computer Science student?",
      "Can you explain one of your academic or personal projects?",
      "Which programming language are you most comfortable with and why?",
      "Tell me about a challenging problem you faced and how you solved it.",
      "Where do you see yourself in the next five years?"
    ];

    return (
      fallbackQuestions[
        Math.min(
          questionNumber - 1,
          fallbackQuestions.length - 1
        )
      ]
    );
  }
}

// ============================================================
// EVALUATE INTERVIEW ANSWER
// ============================================================

export async function evaluateInterviewAnswer(
  data = {}
) {
  // ----------------------------------------------------------
  // IMPORTANT:
  // InterviewPractice.jsx sends:
  //
  // evaluateInterviewAnswer({
  //   question: currentQuestion,
  //   answer: answer
  // })
  //
  // So we read question and answer from the object.
  // ----------------------------------------------------------

  const question =
    data.question || "";

  const answer =
    data.answer || "";

  // ----------------------------------------------------------
  // Empty answer
  // ----------------------------------------------------------

  if (!answer.trim()) {
    return {
      overall: 0,
      relevance: 0,
      communication: 0,
      confidence: 0,
      fluency: 0,

      feedback:
        "No answer was provided.",

      strengths: [],

      improvements: [
        "Please provide an answer."
      ]
    };
  }

  // ==========================================================
  // AI EVALUATION PROMPT
  // ==========================================================

  const prompt = `
You are an expert AI job interviewer evaluating a B.Tech Computer Science fresher.

Interview Question:
${question}

Candidate Answer:
${answer}

Evaluate the candidate's answer carefully.

Give scores from 0 to 100 for:

1. relevance
   - Does the answer actually answer the question?

2. communication
   - Is the answer clear and understandable?

3. confidence
   - Does the answer sound confident and professional?

4. fluency
   - Is the answer smooth and well structured?

5. overall
   - Overall quality of the answer.

Also provide:

- detailed feedback
- 2 to 4 strengths
- 2 to 4 improvements

Important:

The candidate's answer is:

"${answer}"

Do NOT say "No answer was provided" because an answer has been provided.

Return ONLY valid JSON.

Use EXACTLY this structure:

{
  "overall": 75,
  "relevance": 80,
  "communication": 75,
  "confidence": 70,
  "fluency": 72,
  "feedback": "Your answer is relevant and understandable. You can improve it by giving more specific examples.",
  "strengths": [
    "Relevant response",
    "Clear communication"
  ],
  "improvements": [
    "Give specific examples",
    "Use a more structured answer"
  ]
}

Do not use markdown.
Do not use code fences.
Do not add text before or after the JSON.
`;

  try {
    console.log(
      "🤖 Evaluating answer:",
      answer
    );

    const text =
      await askGemini(prompt);

    console.log(
      "🤖 Raw evaluation:",
      text
    );

    const cleaned =
      cleanJson(text);

    console.log(
      "🤖 Cleaned evaluation:",
      cleaned
    );

    const result =
      JSON.parse(cleaned);

    return {
      overall:
        Number(result.overall) || 0,

      relevance:
        Number(result.relevance) || 0,

      communication:
        Number(result.communication) || 0,

      confidence:
        Number(result.confidence) || 0,

      fluency:
        Number(result.fluency) || 0,

      feedback:
        result.feedback ||
        "Good effort. Continue practicing.",

      strengths:
        Array.isArray(
          result.strengths
        )
          ? result.strengths
          : [],

      improvements:
        Array.isArray(
          result.improvements
        )
          ? result.improvements
          : []
    };
  } catch (error) {
    console.error(
      "❌ Gemini Evaluation Error:",
      error
    );

    return {
      overall: 0,
      relevance: 0,
      communication: 0,
      confidence: 0,
      fluency: 0,

      feedback:
        "Unable to evaluate this answer right now. Please try again.",

      strengths: [],

      improvements: [
        "Please try submitting your answer again."
      ]
    };
  }
}

// ============================================================
// GENERATE FINAL INTERVIEW REPORT
// ============================================================

export async function generateInterviewReport(
  data = {}
) {
  const evaluations =
    Array.isArray(
      data.evaluations
    )
      ? data.evaluations
      : [];

  if (evaluations.length === 0) {
    return {
      overall: 0,

      summary:
        "No interview evaluations were available.",

      strengths: [],

      weaknesses: [],

      recommendation:
        "Practice answering interview questions regularly."
    };
  }

  // ==========================================================
  // FINAL REPORT PROMPT
  // ==========================================================

  const prompt = `
You are an expert AI interview evaluator.

Create a final interview performance report for a B.Tech Computer Science fresher.

Interview evaluations:

${JSON.stringify(
  evaluations,
  null,
  2
)}

Analyze the complete interview.

Evaluate:

- Overall performance
- Communication
- Confidence
- Technical knowledge
- Relevance
- Fluency
- Strengths
- Weaknesses
- Areas for improvement
- Final recommendation

Calculate the overall score based on the candidate's actual answers.

Scores must be between 0 and 100.

Return ONLY valid JSON.

Use EXACTLY this structure:

{
  "overall": 78,
  "summary": "The candidate communicated clearly and demonstrated good basic knowledge. More specific examples and structured answers would improve the interview performance.",
  "strengths": [
    "Clear communication",
    "Good basic technical knowledge",
    "Positive attitude"
  ],
  "weaknesses": [
    "Some answers lacked specific examples",
    "Technical explanations could be deeper"
  ],
  "recommendation": "Practice structured answers using the STAR method and explain technical concepts with examples."
}

Do not use markdown.
Do not use code fences.
Do not add text before or after the JSON.
`;

  try {
    console.log(
      "🤖 Generating final interview report..."
    );

    const text =
      await askGemini(prompt);

    console.log(
      "🤖 Raw final report:",
      text
    );

    const cleaned =
      cleanJson(text);

    const result =
      JSON.parse(cleaned);

    return {
      overall:
        Number(result.overall) || 0,

      summary:
        result.summary ||
        "Interview completed successfully.",

      strengths:
        Array.isArray(
          result.strengths
        )
          ? result.strengths
          : [],

      weaknesses:
        Array.isArray(
          result.weaknesses
        )
          ? result.weaknesses
          : [],

      recommendation:
        result.recommendation ||
        "Continue practicing interview questions regularly."
    };
  } catch (error) {
    console.error(
      "❌ Gemini Report Error:",
      error
    );

    return {
      overall: 0,

      summary:
        "Interview completed, but the final AI report could not be generated.",

      strengths: [],

      weaknesses: [],

      recommendation:
        "Continue practicing interview questions regularly."
    };
  }
}
