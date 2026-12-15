// typing time can be 0, e.g. if the whole answer is inserted at once
const MAX_WPM = 500;

export function cpm(typingTime: number, answerLength: number): number {
  return Math.floor((60000 / typingTime) * answerLength);
}

export function wpm(typingTime: number, answerLength: number): number {
  return Math.min(MAX_WPM, Math.floor(cpm(typingTime, answerLength) / 5));
}
