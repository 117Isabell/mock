import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AddClosureForm } from './AddClosureForm';
import type { RestaurantSummary } from '../types';

const restaurants: RestaurantSummary[] = [
  { id: 'camden', name: 'Camden High Street', city: 'London', openNow: true },
  { id: 'broad-street', name: 'Broad Street', city: 'Birmingham', openNow: false },
];

describe('AddClosureForm', () => {
  it('posts the closure and shows a confirmation', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 201,
      json: async () => ['2026-12-10', '2026-12-25'],
    });
    vi.stubGlobal('fetch', fetchMock);
    const user = userEvent.setup();
    render(<AddClosureForm restaurants={restaurants} />);

    await user.selectOptions(screen.getByLabelText('Restaurant'), 'broad-street');
    await user.type(screen.getByLabelText('Date'), '2026-12-10');
    await user.click(screen.getByRole('button', { name: 'Add closure' }));

    expect(await screen.findByRole('status')).toHaveTextContent('Broad Street will be closed on 2026-12-10.');
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/restaurants/broad-street/closures',
      expect.objectContaining({ method: 'POST', body: JSON.stringify({ date: '2026-12-10' }) }),
    );
  });

  it('shows the error from the server', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 400,
        json: async () => ({ error: 'date must be today or in the future' }),
      }),
    );
    const user = userEvent.setup();
    render(<AddClosureForm restaurants={restaurants} />);

    await user.type(screen.getByLabelText('Date'), '2020-01-01');
    await user.click(screen.getByRole('button', { name: 'Add closure' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('date must be today or in the future');
  });
});
