import { saveData, getData } from "../storage";


// Save assessment result

export function saveAssessment(result){

saveData(
"assessmentResult",
result
);

}


// Get assessment result

export function getAssessment(){

return getData(
"assessmentResult"
);

}


// Calculate level

export function calculateLevel(score){


if(score >= 80){

return "Advanced";

}

else if(score >=50){

return "Intermediate";

}

else{

return "Beginner";

}


}


// Analyze weak skill

export function findWeakSkill(scores){


let weakSkill="";


let minScore =
Math.min(
scores.reading,
scores.writing,
scores.vocabulary,
scores.grammar
);



if(minScore===scores.reading){

weakSkill="Reading";

}

else if(minScore===scores.writing){

weakSkill="Writing";

}

else if(minScore===scores.vocabulary){

weakSkill="Vocabulary";

}

else{

weakSkill="Grammar";

}


return weakSkill;


}