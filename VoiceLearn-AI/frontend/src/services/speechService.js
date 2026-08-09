import api from "./api";

export const uploadSpeech = (formData) => {
    return api.post("/speech/upload", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
};

export const getSpeechHistory = (userId) => {
    return api.get(`/speech/history/${userId}`);
};