import api from "./api";

export const getBadges = (userId) => {
    return api.get(`/badges/${userId}`);
};

export const getLeaderboard = () => {
    return api.get("/leaderboard");
};

export const getRewards = (userId) => {
    return api.get(`/rewards/${userId}`);
};

export const getAchievements = (userId) => {
    return api.get(`/achievements/${userId}`);
};