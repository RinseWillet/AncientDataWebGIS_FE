import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import type { NewsItem } from '../news/newsLoader';
import News from './News';

const item = (overrides: Partial<NewsItem> & Pick<NewsItem, 'slug'>): NewsItem => ({
  date: '2026-09-09',
  title: overrides.slug,
  tag: 'interface',
  lead: false,
  draft: false,
  body: 'Text.',
  ...overrides,
});

const items = [
  item({ slug: 'Lead story', date: '2026-12-28', lead: true }),
  item({ slug: 'September story', body: 'See [the site](https://example.org).' }),
  item({ slug: 'August story', date: '2026-08-31', tag: 'map-data' }),
];

const filter = (name: string) => screen.getByRole('button', { name });

describe('News page', () => {
  afterEach(cleanup);

  it('shows the lead item apart from the items grouped by month', () => {
    render(<News items={items} />);

    expect(screen.getByRole('heading', { name: 'Lead story', level: 2 })).toBeInTheDocument();
    const september = screen.getByRole('region', { name: 'September 2026' });
    expect(within(september).getByRole('heading', { name: 'September story' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'August 2026' })).toBeInTheDocument();
    expect(screen.queryByRole('region', { name: 'December 2026' })).not.toBeInTheDocument();
  });

  it('counts items per tag and offers no filter for unused tags', () => {
    render(<News items={items} />);

    expect(filter('All · 3')).toHaveAttribute('aria-pressed', 'true');
    expect(filter('Interface · 2')).toBeInTheDocument();
    expect(filter('Map & data · 1')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Research/ })).not.toBeInTheDocument();
  });

  it('filters by tag, including the lead item, and back again', () => {
    render(<News items={items} />);

    fireEvent.click(filter('Map & data · 1'));

    expect(screen.getByRole('heading', { name: 'August story' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Lead story' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'September story' })).not.toBeInTheDocument();

    fireEvent.click(filter('All · 3'));

    expect(screen.getByRole('heading', { name: 'Lead story' })).toBeInTheDocument();
  });

  it('opens links from the Markdown body in a new tab', () => {
    render(<News items={items} />);

    expect(screen.getByRole('link', { name: 'the site' })).toHaveAttribute('target', '_blank');
  });

  it('renders only the heading when there is no news', () => {
    render(<News items={[]} />);

    expect(screen.getByRole('heading', { name: 'News' })).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
