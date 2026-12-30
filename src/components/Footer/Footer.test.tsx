import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Footer from './Footer';

const renderFooter = (isHercules = false, onToggleHercules = vi.fn()) => {
  render(
    <MemoryRouter>
      <Footer isHercules={isHercules} onToggleHercules={onToggleHercules} />
    </MemoryRouter>
  );
  return { onToggleHercules };
};

afterEach(cleanup);

describe('Footer links', () => {
  it('links to the pages of the site and to the accounts elsewhere', () => {
    renderFooter();

    [
      'Atlas',
      'Research',
      'Data list',
      'Dashboard',
      'About',
      'News',
      'Suggest a change',
      'Data & texts: CC BY 4.0',
      'GitHub',
      'YouTube',
      'LinkedIn',
    ].forEach((name) => expect(screen.getByRole('link', { name })).toBeInTheDocument());
  });

  it('no longer links to Instagram or the old portfolio demos', () => {
    renderFooter();

    expect(screen.queryByRole('link', { name: /Instagram|study/i })).not.toBeInTheDocument();
  });
});

describe('Footer Hercules switch', () => {
  const hercules = () => screen.getByRole('button', { name: 'Hercules terminal (F9)' });

  it('toggles Hercules mode', () => {
    const { onToggleHercules } = renderFooter();

    fireEvent.click(hercules());

    expect(onToggleHercules).toHaveBeenCalledOnce();
  });

  it.each([true, false])('tells whether the mode is on (%s)', (isHercules) => {
    renderFooter(isHercules);

    expect(hercules()).toHaveAttribute('aria-pressed', String(isHercules));
  });
});
