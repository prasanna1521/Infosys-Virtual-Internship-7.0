import badges from "../data/badges";



// Get earned badges

export function getEarnedBadges(){


let xp =

Number(
localStorage.getItem("xp")
)
||0;



return badges.filter(

badge =>

xp >= badge.requiredXP

);


}



// Add XP

export function addXP(points){


let currentXP =

Number(

localStorage.getItem("xp")

)||0;



currentXP += points;



localStorage.setItem(

"xp",

currentXP

);



return currentXP;


}



// Get XP

export function getXP(){


return Number(

localStorage.getItem("xp")

)||0;


}