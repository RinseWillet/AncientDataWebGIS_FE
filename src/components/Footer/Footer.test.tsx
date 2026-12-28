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

describe('Footer social media', () => {
  it('links to YouTube and LinkedIn', () => {
    renderFooter();

    expect(screen.getByRole('link', { name: 'YouTube' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument();
  });

  it('no longer links to Instagram', () => {
    renderFooter();

    expect(screen.queryByRole('link', { name: 'Instagram' })).not.toBeInTheDocument();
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
