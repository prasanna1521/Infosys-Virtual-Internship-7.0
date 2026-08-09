import lessons from "../data/lessons";



export function getRecommendedLessons(
level,
weakSkill
){


const recommended = lessons.filter(

lesson =>

lesson.skill === weakSkill ||
lesson.difficulty === level


);


return recommended.slice(0,5);


}



// Generate learning path

export function createLearningPath(result){


return {

level:result.level,

focus:
result.weakSkill,

lessons:
getRecommendedLessons(
result.level,
result.weakSkill
)


};


}