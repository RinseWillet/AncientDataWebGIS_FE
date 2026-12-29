import { describe, expect, it } from 'vitest';
import { latestNews, news, parseNewsItem, toNewsList } from './newsLoader';

const markdown = (frontMatter: string, body = 'Body text.') =>
  `---\n${frontMatter}\n---\n\n${body}\n`;
const valid = 'date: 2026-09-09\ntitle: A title\ntag: research';

describe('parseNewsItem', () => {
  it('reads front matter, body and the slug from the file name', () => {
    const item = parseNewsItem('../content/news/2026-09-09-a.md', markdown(`${valid}\nlead: true`));

    expect(item).toEqual({
      slug: '2026-09-09-a',
      date: '2026-09-09',
      title: 'A title',
      tag: 'research',
      lead: true,
      draft: false,
      body: 'Body text.',
    });
  });

  it('accepts Windows line endings and quoted titles containing a colon', () => {
    const raw = markdown("date: 2026-09-09\ntitle: 'Added: maps'\ntag: map-data").replace(
      /\n/g,
      '\r\n'
    );

    expect(parseNewsItem('a.md', raw).title).toBe('Added: maps');
  });

  it.each([
    ['no front matter', 'Just text.', 'missing front matter'],
    ['a bad date', markdown('date: 9 Sep\ntitle: T\ntag: research'), 'date must be YYYY-MM-DD'],
    ['no title', markdown('date: 2026-09-09\ntag: research'), 'missing title'],
    ['an unknown tag', markdown('date: 2026-09-09\ntitle: T\ntag: toString'), 'unknown tag'],
  ])('rejects %s', (_case, raw, message) => {
    expect(() => parseNewsItem('broken.md', raw)).toThrow(`News item "broken": ${message}`);
  });
});

describe('toNewsList', () => {
  const files = {
    'b.md': markdown(valid),
    'a.md': markdown(valid),
    'newer.md': markdown('date: 2026-10-01\ntitle: Newer\ntag: project'),
    'draft.md': markdown('date: 2026-11-01\ntitle: Draft\ntag: project\ndraft: true'),
  };

  it('sorts newest first, then by file name, and leaves drafts out', () => {
    expect(toNewsList(files, false).map((item) => item.slug)).toEqual(['newer', 'a', 'b']);
  });

  it('includes drafts when asked to', () => {
    expect(toNewsList(files, true)[0].slug).toBe('draft');
  });

  it('fails when any file is invalid', () => {
    expect(() => toNewsList({ ...files, 'bad.md': 'oops' }, false)).toThrow('News item "bad"');
  });
});

describe('news content', () => {
  it('parses every file in src/content/news', () => {
    expect(news.length).toBeGreaterThanOrEqual(12);
  });

  it('offers the newest three items for Home', () => {
    expect(latestNews()).toEqual(news.slice(0, 3));
  });
});
