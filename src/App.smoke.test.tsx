import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import App from './App';
import { store } from './app/store';

describe('App smoke test', () => {
  it('renders the navigation shell', async () => {
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={['/']}>
          <App />
        </MemoryRouter>
      </Provider>
    );

    expect((await screen.findAllByRole('link', { name: 'AncientData' })).length).toBeGreaterThan(0);
  });
});

