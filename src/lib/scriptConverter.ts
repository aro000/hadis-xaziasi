/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

const latinToCyrillicMap: Record<string, string> = {
  'A': 'А', 'a': 'а',
  'B': 'Б', 'b': 'б',
  'V': 'В', 'v': 'в',
  'G': 'Г', 'g': 'г',
  'D': 'Д', 'd': 'д',
  'E': 'Е', 'e': 'е',
  'J': 'Ж', 'j': 'ж',
  'Z': 'З', 'z': 'з',
  'I': 'И', 'i': 'и',
  'Y': 'Й', 'y': 'й',
  'K': 'К', 'k': 'к',
  'L': 'Л', 'l': 'л',
  'M': 'М', 'm': 'м',
  'N': 'Н', 'n': 'н',
  'O': 'О', 'o': 'о',
  'P': 'П', 'p': 'п',
  'R': 'Р', 'r': 'р',
  'S': 'С', 's': 'с',
  'T': 'Т', 't': 'т',
  'U': 'У', 'u': 'у',
  'F': 'Ф', 'f': 'ф',
  'X': 'Х', 'x': 'х',
  'Ts': 'Ц', 'ts': 'ц',
  'Ch': 'Ч', 'ch': 'ч',
  'Sh': 'Ш', 'sh': 'ш',
  'Yu': 'Ю', 'yu': 'ю',
  'Ya': 'Я', 'ya': 'я',
  "O'": 'Ў', "o'": 'ў',
  "G'": 'Ғ', "g'": 'ғ',
  'H': 'Ҳ', 'h': 'ҳ',
  'Q': 'Қ', 'q': 'қ',
};

export function toCyrillic(text: string): string {
  let result = text;
  
  // Replace multi-char combinations first
  const multiChars = ["O'", "o'", "G'", "g'", "Ch", "ch", "Sh", "sh", "Yu", "yu", "Ya", "ya", "Ts", "ts"];
  multiChars.forEach(lc => {
    const regex = new RegExp(lc, 'g');
    result = result.replace(regex, latinToCyrillicMap[lc] || lc);
  });

  // Replace single chars
  return result.split('').map(char => latinToCyrillicMap[char] || char).join('');
}
