export function analyzePerformance(
  reading,
  writing,
  comprehension
) {
  let message = "";

  if (
    reading >= 80 &&
    writing >= 80 &&
    comprehension >= 80
  ) {
    message =
      "Excellent! You have strong literacy skills.";
  } else if (
    writing <
    reading &&
    writing <
    comprehension
  ) {
    message =
      "Focus more on sentence writing and grammar.";
  } else if (
    reading <
    writing &&
    reading <
    comprehension
  ) {
    message =
      "Practice reading passages daily to improve fluency.";
  } else {
    message =
      "Practice comprehension exercises to improve understanding.";
  }

  return message;
}