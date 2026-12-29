import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import ModernReferenceList from './ModernReferenceList';

afterEach(cleanup);

it('links only absolute HTTP(S) references and displays other references as text', () => {
  render(
    <ModernReferenceList
      references={[
        { id: 1, shortRef: 'Book', fullRef: 'Online book', url: 'https://example.org/book' },
        { id: 2, shortRef: 'File', fullRef: 'Archived work', url: 'ftp://example.org/work' },
        { id: 3, shortRef: 'Page', fullRef: 'Magazine page', url: '/magazine' },
      ]}
    />
  );

  expect(screen.getByRole('link', { name: 'Online book' })).toHaveAttribute('href', 'https://example.org/book');
  expect(screen.getAllByRole('link')).toHaveLength(1);
  expect(screen.getByText('Archived work')).toBeInTheDocument();
  expect(screen.getByText('Magazine page')).toBeInTheDocument();
});
