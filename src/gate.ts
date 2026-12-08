export const maxEntryCharacters = 200;

export function assertEntryGate(text: string): void {
  const characters = [...text].length;
  if (characters === 0 || characters > maxEntryCharacters) {
    throw new Error(`entry must be 1-${maxEntryCharacters} characters, got ${characters}`);
  }
  if (!/\S/u.test(text)) {
    throw new Error('entry must contain non-whitespace text');
  }
  if (/\r|\n/u.test(text)) {
    throw new Error('entry must be one line');
  }
}
