export function generateRecommendation(scores) {

  const avg =
    (scores.reading +
      scores.writing +
      scores.vocabulary +
      scores.grammar) / 4;

  let level = "Beginner";

  if (avg >= 80) {
    level = "Advanced";
  } else if (avg >= 60) {
    level = "Intermediate";
  }

  const skills = {
    Reading: scores.reading,
    Writing: scores.writing,
    Vocabulary: scores.vocabulary,
    Grammar: scores.grammar,
  };

  let weakSkill = Object.keys(skills)[0];

  Object.keys(skills).forEach((skill) => {
    if (skills[skill] < skills[weakSkill]) {
      weakSkill = skill;
    }
  });

  let lessons = [];

  switch (weakSkill) {
    case "Reading":
      lessons = [1, 2, 3];
      break;

    case "Writing":
      lessons = [4, 5, 6];
      break;

    case "Vocabulary":
      lessons = [7, 8, 9];
      break;

    case "Grammar":
      lessons = [10, 11, 12];
      break;

    default:
      lessons = [1];
  }

  return {
    level,
    weakSkill,
    lessons,
  };
}