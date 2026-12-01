import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HelmetProvider } from '@dr.pogodin/react-helmet';
import { MemoryRouter, Route, Routes } from 'react-router';
import { expect, it } from 'vitest';
import RoadmapPage from '../../pages/roadmap';

function show() {
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={['/roadmap']}>
        <Routes>
          <Route path="/roadmap" element={<RoadmapPage />} />
          <Route path="/our-story" element={<h1>About Us</h1>} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );
}

it('shows a four-stage public roadmap with clear funding labels above feature names', async () => {
  show();
  expect(screen.getByRole('heading', { level: 1, name: 'Small beginnings. A better block ahead.' })).toBeVisible();
  await waitFor(() => expect(document.title).toBe('Our Roadmap | Blokpakt'));
  const timeline = screen.getByRole('list', { name: 'Product milestones' });
  const stages = within(timeline).getAllByRole('article');
  expect(stages).toHaveLength(4);
  expect(within(stages[0]).getByText('We are here')).toBeVisible();
  expect(within(stages[0]).getByText('Built · launch checks pending')).toBeVisible();
  for (const stage of stages.slice(1)) {
    const target = within(stage).getByText('Not set yet');
    const feature = within(stage).getByRole('heading', { level: 3 });
    expect(target.compareDocumentPosition(feature) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(stage).queryByText('We are here')).not.toBeInTheDocument();
  }
});

it('does not manufacture revenue, profit, user counts, percentages, or live progress', () => {
  show();
  const data = screen.getByRole('region', { name: 'Data transparency' });
  expect(within(data).getByText('Platform revenue')).toBeVisible();
  expect(within(data).getByText('Net profit')).toBeVisible();
  expect(within(data).getByText('People using Blokpakt')).toBeVisible();
  expect(within(data).getAllByText('Not connected')).toHaveLength(3);
  expect(screen.getByText('Manually updated. No live financial feed.')).toBeVisible();
  expect(screen.getByText(/Missing figures are not zero revenue, zero profit, or zero users/)).toBeVisible();
  expect(screen.getByText(/Target amounts have not been set/)).toBeVisible();
  expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
  expect(screen.queryByText(/\$\s*\d/)).not.toBeInTheDocument();
});

it('keeps required payments and future tools distinct from implemented request tools', () => {
  show();
  const payments = screen.getByRole('article', { name: 'Online payments & platform fees' });
  expect(payments).toHaveTextContent('Next priority');
  expect(payments).toHaveTextContent('required parts of our model');
  expect(payments).toHaveTextContent('cancellation and refund rules');
  expect(payments).toHaveTextContent('Pay in full before service');
  expect(screen.getAllByText('Future direction')).toHaveLength(2);
  expect(screen.getByText(/not automatically launch it/)).toBeVisible();
  expect(screen.getByText(/Live tracking and automatic notifications are not enabled/)).toBeVisible();
});

it('offers an accessible timeline jump and working About Us navigation', async () => {
  show();
  expect(screen.getByRole('link', { name: 'Walk the roadmap' })).toHaveAttribute('href', '#milestones');
  expect(screen.getByRole('region', { name: 'Every step should earn its place.' })).toHaveAttribute('id', 'milestones');
  await userEvent.setup().click(screen.getByRole('link', { name: 'Get to know Blokpakt' }));
  expect(screen.getByRole('heading', { name: 'About Us' })).toBeVisible();
});
