export function randomDelay(min = 300, max = 800) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

export function responseDelay() {
  return import.meta.env.MODE === 'test' ? 0 : randomDelay();
}
