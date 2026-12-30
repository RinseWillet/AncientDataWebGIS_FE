import { useState } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import { NEWS_TAGS, news, type NewsItem, type NewsTag } from '../news/newsLoader';
import './News.css';

// The site is written in English, so dates don't follow the browser language. UTC keeps a
// date-only string on its own day in every time zone.
const dateFormat = (options: Intl.DateTimeFormatOptions) => {
  const format = new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'UTC' });
  return (date: string) => format.format(new Date(date));
};

const formatFullDate = dateFormat({ day: 'numeric', month: 'long', year: 'numeric' });
const formatDay = dateFormat({ day: 'numeric', month: 'long' });
const formatMonth = dateFormat({ month: 'long', year: 'numeric' });

const markdownComponents: Components = {
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  ),
};

/** Keeps the order of `items`, which are already newest first. */
const groupByMonth = (items: NewsItem[]): [string, NewsItem[]][] => {
  const months = new Map<string, NewsItem[]>();
  items.forEach((item) => {
    const month = formatMonth(item.date);
    months.set(month, [...(months.get(month) ?? []), item]);
  });
  return [...months];
};

const Tag = ({ tag }: { tag: NewsTag }) => (
  <span className={`news-tag news-tag--${tag}`}>{NEWS_TAGS[tag]}</span>
);

const Body = ({ item }: { item: NewsItem }) => (
  <div className="news-body">
    <ReactMarkdown components={markdownComponents}>{item.body}</ReactMarkdown>
  </div>
);

const News = ({ items = news }: { items?: NewsItem[] }) => {
  const [activeTag, setActiveTag] = useState<NewsTag | null>(null);

  const visible = activeTag ? items.filter((item) => item.tag === activeTag) : items;
  const lead = visible.find((item) => item.lead);
  const months = groupByMonth(visible.filter((item) => item !== lead));

  const filters = [
    { tag: null, label: 'All', count: items.length },
    ...(Object.keys(NEWS_TAGS) as NewsTag[]).map((tag) => ({
      tag,
      label: NEWS_TAGS[tag],
      count: items.filter((item) => item.tag === tag).length,
    })),
  ].filter(({ count }) => count > 0);

  return (
    <div className="pagebox">
      <main className="news-page">
        <h1>News</h1>

        <div className="news-filters" role="group" aria-label="Filter news by kind">
          {filters.map(({ tag, label, count }) => (
            <button
              key={label}
              type="button"
              className="news-filter"
              aria-pressed={activeTag === tag}
              onClick={() => setActiveTag(tag)}
            >
              {label} · {count}
            </button>
          ))}
        </div>

        {lead && (
          <article className="news-lead">
            <div className="news-lead__meta">
              <time dateTime={lead.date}>{formatFullDate(lead.date)}</time>
              <Tag tag={lead.tag} />
            </div>
            <h2 className="news-lead__title">{lead.title}</h2>
            <Body item={lead} />
          </article>
        )}

        {months.map(([month, monthItems]) => (
          <section key={month} aria-label={month}>
            <h2 className="news-month">{month}</h2>
            {monthItems.map((item) => (
              <article key={item.slug} className="news-item">
                <div className="news-item__meta">
                  <time dateTime={item.date}>{formatDay(item.date)}</time>
                  <Tag tag={item.tag} />
                </div>
                <div>
                  <h3 className="news-item__title">{item.title}</h3>
                  <Body item={item} />
                </div>
              </article>
            ))}
          </section>
        ))}
      </main>
    </div>
  );
};

export default News;
