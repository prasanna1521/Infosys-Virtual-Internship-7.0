import api from "./api";

export const getDailyReport = (userId) => {
    return api.get(`/reports/daily/${userId}`);
};

export const getWeeklyReport = (userId) => {
    return api.get(`/reports/weekly/${userId}`);
};

export const getMonthlyReport = (userId) => {
    return api.get(`/reports/monthly/${userId}`);
};