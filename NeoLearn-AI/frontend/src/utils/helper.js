export function getOverallPercentage(
  reading,
  writing,
  comprehension
) {
  return Math.round(
    (reading + writing + comprehension) / 3
  );
}

export function getCurrentDate() {
  return new Date().toLocaleDateString();
}

export function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function randomNumber(min, max) {
  return Math.floor(
    Math.random() * (max - min + 1)
  ) + min;
}