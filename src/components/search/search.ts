import type { SearchRow } from "@/app/api/search-index/route";

export type SearchHit = {
  name: string;
  href: string;
  image: string;
  category: string;
  /** The item code that matched, when the search was by code. */
  code?: string;
  codeCount: number;
};

let indexPromise: Promise<SearchRow[]> | null = null;

/** Downloads the search index once per visit, on first use. */
export function loadSearchIndex(): Promise<SearchRow[]> {
  indexPromise ??= fetch("/api/search-index")
    .then((res) => {
      if (!res.ok) throw new Error(`Search index ${res.status}`);
      return res.json() as Promise<SearchRow[]>;
    })
    .catch((error) => {
      indexPromise = null; // allow a retry on the next keystroke
      throw error;
    });
  return indexPromise;
}

const normalise = (value: string) => value.toLowerCase().replace(/\s+/g, " ").trim();
/** Codes are compared without spaces or dashes, so "r06101", "R06 101" and "R06-101" all match. */
const compact = (value: string) => value.toLowerCase().replace(/[\s-]/g, "");

/**
 * Ranks products for a query: exact item code, code prefix, name start, words in the name,
 * then category. Every word of the query must appear in the name, category or a code.
 */
export function searchProducts(rows: SearchRow[], rawQuery: string, limit = 8): SearchHit[] {
  const query = normalise(rawQuery);
  if (query.length < 2) return [];
  const words = query.split(" ");
  const codeQuery = compact(query);
  const looksLikeCode = /\d/.test(codeQuery);

  const scored: { hit: SearchHit; score: number }[] = [];

  for (const [name, href, image, category, codes] of rows) {
    const lowerName = name.toLowerCase();
    const lowerCategory = category.toLowerCase();
    let score = 0;
    let code: string | undefined;

    if (looksLikeCode) {
      const exact = codes.find((c) => compact(c) === codeQuery);
      const prefix = exact ?? codes.find((c) => compact(c).startsWith(codeQuery));
      if (exact) score = 100;
      else if (prefix) score = 80;
      code = prefix;
    }

    if (!score) {
      const everyWord = words.every(
        (w) => lowerName.includes(w) || lowerCategory.includes(w) || codes.some((c) => c.toLowerCase().includes(w)),
      );
      if (!everyWord) continue;
      if (lowerName.startsWith(query)) score = 60;
      else if (lowerName.includes(query)) score = 50;
      else if (words.every((w) => lowerName.includes(w))) score = 40;
      else score = 20; // matched partly through the category
    }

    scored.push({ hit: { name, href, image, category, code, codeCount: codes.length }, score });
  }

  return scored
    .sort((a, b) => b.score - a.score || a.hit.name.length - b.hit.name.length)
    .slice(0, limit)
    .map((s) => s.hit);
}
