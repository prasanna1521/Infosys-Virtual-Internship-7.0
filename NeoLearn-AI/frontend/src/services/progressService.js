// src/services/progressService.js

export function getProgress() {

    const completedLessons =
        Number(localStorage.getItem("completedLessons")) || 0;

    const totalLessons = 60;

    const progress = Math.round(
        (completedLessons / totalLessons) * 100
    );

    return {

        completedLessons,

        totalLessons,

        progress

    };

}

export function completeLesson() {

    const completed =
        Number(localStorage.getItem("completedLessons")) || 0;

    localStorage.setItem(

        "completedLessons",

        completed + 1

    );

}

export function resetProgress() {

    localStorage.setItem(

        "completedLessons",

        0

    );

    localStorage.setItem(

        "xp",

        0

    );

    localStorage.setItem(

        "coins",

        0

    );

    localStorage.setItem(

        "streak",

        1

    );

}