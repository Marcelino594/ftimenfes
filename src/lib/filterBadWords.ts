import { badwords } from "@/data/badwords";

// Peta karakter leetspeak ke huruf normal
const leetMap: Record<string, string> = {
  '4': 'a',
  '@': 'a',
  '8': 'b',
  '3': 'e',
  '6': 'g',
  '9': 'g',
  '1': 'i',
  '!': 'i',
  '|': 'i',
  '0': 'o',
  '5': 's',
  '$': 's',
  '7': 't',
  '+': 't',
  '2': 'z',
};

export const normalizeText = (text: string): string => {
  let normalized = text.toLowerCase();

  // ubah leetspeak ke huruf biasa
  normalized = normalized
    .split('')
    .map((ch) => leetMap[ch] || ch)
    .join('');

  // hanya biarkan huruf dan spasi
  normalized = normalized.replace(/[^a-z\s]/g, '');

  return normalized.trim();
};

export const filterBadWords = (input: string): boolean => {
  const normalized = normalizeText(input);

  // pisahkan per kata
  const words = normalized.split(/\s+/);

  return words.some((word) => {
    return badwords.some((badword) => {
      const normalizedBad = normalizeText(badword);

      // Buat regex dinamis: huruf boleh diulang 1+ kali (ex: anjiiinggg)
      const flexiblePattern = normalizedBad
        .split('')
        .map((ch) => `${ch}+`) // tiap huruf bisa muncul berulang
        .join('');

      // regex berbasis huruf fleksibel
      const regex = new RegExp(`^${flexiblePattern}$`, "i");

      return regex.test(word);
    });
  });
};
