import { cleanup, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, describe, expect, it } from 'vitest';
import Footer from './Footer';

describe('Footer social media', () => {
  afterEach(cleanup);

  const renderFooter = () =>
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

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
