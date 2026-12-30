const MINOR_WORDS = new Set(["of", "and", "for", "the", "in", "at", "to"]);
const TITLES = new Set(["ST", "DR", "MR", "SR", "FR"]);
const ACRONYMS = new Set(["MES", "AWH", "ACE", "WMO", "IHRD", "CHMKM", "MEA", "IIIT", "IIT"]);

export function formatCollegeName(name: string): string {
  const isAllCaps = name === name.toUpperCase();

  return name.trim().replace(/\p{L}+(?:['’]\p{L}+)*/gu, (word, offset: number) => {
    const upper = word.toUpperCase();
    const lower = word.toLowerCase();

    if (offset > 0 && MINOR_WORDS.has(lower)) return lower;
    if (ACRONYMS.has(upper)) return upper;
    if (TITLES.has(upper)) return upper.charAt(0) + lower.slice(1);

    const isCapsWord = word.length > 1 && word === upper;
    const isShortForm = isCapsWord && (isAllCaps ? !/[AEIOUY]/.test(word) : word.length <= 4);
    if (isShortForm) return word;

    return upper.charAt(0) + (isCapsWord ? lower.slice(1) : word.slice(1));
  });
}
