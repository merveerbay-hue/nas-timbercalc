export type SearchEntry = {
  type: 'product' | 'collection' | 'journal' | 'material';
  title: string;
  href: string;
  meta: string;
  keywords: string;
};

const normalise = (s: string) => s.toLocaleLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');

/** Every query term must appear in the entry's title, meta or keywords. */
export const searchEntries = (entries: SearchEntry[], query: string): SearchEntry[] => {
  const terms = normalise(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];
  return entries.filter((e) => {
    const hay = normalise(`${e.title} ${e.meta} ${e.keywords}`);
    return terms.every((term) => hay.includes(term));
  });
};
