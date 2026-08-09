// src/services/rewardService.js

export function addXP(points) {

    const xp =
        Number(localStorage.getItem("xp")) || 0;

    localStorage.setItem(

        "xp",

        xp + points

    );

}

export function addCoins(coinsEarned) {

    const coins =
        Number(localStorage.getItem("coins")) || 0;

    localStorage.setItem(

        "coins",

        coins + coinsEarned

    );

}

export function addRewards(xp, coins) {

    addXP(xp);

    addCoins(coins);

}

export function getRewards() {

    return {

        xp:
            Number(localStorage.getItem("xp")) || 0,

        coins:
            Number(localStorage.getItem("coins")) || 0

    };

}