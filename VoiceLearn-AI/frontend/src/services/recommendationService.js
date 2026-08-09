import api from "./api";

// Get AI Recommendations
export const getRecommendations = (userId) => {
    return api.get(`/recommendations/${userId}`);
};

// Generate AI Recommendation
export const generateRecommendation = (userId) => {
    return api.post(`/recommendations/generate/${userId}`);
};

// Save Recommendation
export const saveRecommendation = (recommendationData) => {
    return api.post("/recommendations/save", recommendationData);
};

// Recommendation History
export const getRecommendationHistory = (userId) => {
    return api.get(`/recommendations/history/${userId}`);
};

// Delete Recommendation
export const deleteRecommendation = (recommendationId) => {
    return api.delete(`/recommendations/${recommendationId}`);
};