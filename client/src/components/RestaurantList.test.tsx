import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { RestaurantList } from './RestaurantList';
import type { RestaurantSummary } from '../types';

const restaurants: RestaurantSummary[] = [
  { id: 'camden', name: 'Camden High Street', city: 'London', openNow: true },
  { id: 'broad-street', name: 'Broad Street', city: 'Birmingham', openNow: false },
];

function mockFetchResponse(body: unknown) {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => body,
    }),
  );
}

describe('RestaurantList', () => {
  it('renders a row for each restaurant', async () => {
    mockFetchResponse(restaurants);
    render(<RestaurantList />);

    expect(await screen.findByText('Camden High Street')).toBeInTheDocument();
    expect(screen.getByText('Broad Street')).toBeInTheDocument();
  });

  it('shows a loading state, then an Open now / Closed badge for each restaurant', async () => {
    mockFetchResponse(restaurants);
    render(<RestaurantList />);

    expect(screen.getByText(/loading/i)).toBeInTheDocument();

    const camden = (await screen.findByText('Camden High Street')).closest('li')!;
    const broadStreet = screen.getByText('Broad Street').closest('li')!;

    expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
    expect(within(camden).getByText('Open now')).toBeInTheDocument();
    expect(within(broadStreet).getByText('Closed')).toBeInTheDocument();
  });

  it('shows a friendly error message if the request fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        json: async () => ({ error: 'boom' }),
      }),
    );
    render(<RestaurantList />);

    expect(await screen.findByRole('alert')).toHaveTextContent(/couldn't load the restaurants/i);
    expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();
  });

  it('shows a friendly error message if the network is down', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    render(<RestaurantList />);

    expect(await screen.findByRole('alert')).toHaveTextContent(/couldn't load the restaurants/i);
  });
});
