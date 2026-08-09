import axios from "axios";

// Spring Boot Backend Base URL
const API = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// ============================
// Assessment APIs
// ============================

// Submit Assessment
export const submitAssessment = (data) =>
  API.post("/assessment", data);

// Get Assessment by User ID
export const getAssessment = (userId) =>
  API.get(`/assessment/${userId}`);

// ============================
// Recommendation APIs
// ============================

// Get AI Recommended Lessons
export const getRecommendations = (userId) =>
  API.get(`/recommendations/${userId}`);

// ============================
// Learning Path APIs
// ============================

// Get Learning Path
export const getLearningPath = (userId) =>
  API.get(`/learning-path/${userId}`);

// Mark Lesson Completed
export const completeLesson = (lessonId) =>
  API.put(`/learning-path/complete/${lessonId}`);

// ============================
// Prediction APIs
// ============================

// Predict Future Proficiency
export const predictProgress = (userId) =>
  API.get(`/prediction/${userId}`);

// ============================
// Lesson APIs
// ============================

// Get All Lessons
export const getLessons = () =>
  API.get("/lessons");

// Get Lesson by ID
export const getLessonById = (lessonId) =>
  API.get(`/lessons/${lessonId}`);

export default API;