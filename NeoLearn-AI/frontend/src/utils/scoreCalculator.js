export function calculateReadingScore(
  questions,
  answers
) {
  let correct = 0;

  questions.forEach((question, index) => {
    if (answers[index] === question.answer) {
      correct++;
    }
  });

  return Math.round(
    (correct / questions.length) * 100
  );
}

export function calculateWritingScore(text) {
  const words = text
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0).length;

  if (words === 0) return 0;

  if (words < 5) return 40;

  if (words < 10) return 60;

  if (words < 20) return 80;

  return 100;
}

export function calculateComprehensionScore(
  questions,
  answers
) {
  let correct = 0;

  questions.forEach((question, index) => {
    if (answers[index] === question.answer) {
      correct++;
    }
  });

  return Math.round(
    (correct / questions.length) * 100
  );
}