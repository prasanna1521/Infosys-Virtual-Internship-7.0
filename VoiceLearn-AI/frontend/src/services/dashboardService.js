import api from "./api";

export const getDashboard = (userId) => {
    return api.get(`/dashboard/${userId}`);
};

export const getProgress = (userId) => {
    return api.get(`/progress/${userId}`);
};

export const getSkills = (userId) => {
    return api.get(`/skills/${userId}`);
};