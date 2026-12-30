/**
 * News as Markdown files (like the book chapters): src/content/news/*.md, each with a
 * front-matter block (date, title, tag, lead?, draft?). Adding a news item = adding a file.
 */
export const NEWS_TAGS = {
  'map-data': 'Map & data',
  research: 'Research',
  interface: 'Interface',
  'under-the-hood': 'Under the hood',
  project: 'Project',
} as const;

export type NewsTag = keyof typeof NEWS_TAGS;

export interface NewsItem {
  slug: string;
  date: string; // YYYY-MM-DD
  title: string;
  tag: NewsTag;
  lead: boolean;
  draft: boolean;
  body: string; // Markdown
}

const FRONT_MATTER = /^---\n([\s\S]*?)\n---(?:\n|$)([\s\S]*)$/;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const isNewsTag = (value: string): value is NewsTag => Object.keys(NEWS_TAGS).includes(value);

const parseFrontMatter = (block: string): Record<string, string> =>
  Object.fromEntries(
    block
      .split('\n')
      .filter((line) => line.includes(':'))
      .map((line) => {
        const colon = line.indexOf(':');
        const value = line.slice(colon + 1).trim();
        return [line.slice(0, colon).trim(), value.replace(/^'(.*)'$/, '$1')];
      })
  );

export const parseNewsItem = (path: string, raw: string): NewsItem => {
  const slug = (path.split('/').pop() ?? path).replace(/\.md$/, '');
  const fail = (reason: string) => new Error(`News item "${slug}": ${reason}`);

  const match = raw.replace(/\r\n/g, '\n').match(FRONT_MATTER);
  if (!match) throw fail('missing front matter');

  const [, frontMatter, body] = match;
  const { date = '', title = '', tag = '', lead, draft } = parseFrontMatter(frontMatter);
  if (!ISO_DATE.test(date)) throw fail('date must be YYYY-MM-DD');
  if (!title) throw fail('missing title');
  if (!isNewsTag(tag)) throw fail(`unknown tag "${tag}"`);

  return {
    slug,
    date,
    title,
    tag,
    lead: lead === 'true',
    draft: draft === 'true',
    body: body.trim(),
  };
};

/** Newest first; items of the same day are ordered by file name. */
export const toNewsList = (files: Record<string, string>, includeDrafts: boolean): NewsItem[] =>
  Object.entries(files)
    .map(([path, raw]) => parseNewsItem(path, raw))
    .filter((item) => includeDrafts || !item.draft)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));

const files = import.meta.glob('../content/news/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

export const news: NewsItem[] = toNewsList(files, import.meta.env.DEV);

export const latestNews = (count = 3): NewsItem[] => news.slice(0, count);
