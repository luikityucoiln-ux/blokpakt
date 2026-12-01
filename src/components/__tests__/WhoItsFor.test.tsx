import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { expect, it } from 'vitest';
import WhoItsFor from '../WhoItsFor';

function show() {
  render(
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<WhoItsFor />} />
        <Route path="/request-service" element={<h1>Service request</h1>} />
        <Route path="/join" element={<h1>Provider demo</h1>} />
      </Routes>
    </MemoryRouter>,
  );
}

it('offers two distinct audience paths with honest pilot and demo expectations', () => {
  show();
  const section = screen.getByRole('region', { name: 'One neighborhood. Two ways to take part.' });
  expect(within(section).getAllByRole('link')).toHaveLength(2);
  const homeowners = within(section).getByRole('link', { name: 'For homeowners Request a service' });
  expect(homeowners).toHaveAttribute('href', '/request-service');
  expect(homeowners).toHaveTextContent('US pilot');
  expect(homeowners).toHaveTextContent('A request is not a confirmed booking');
  const providers = within(section).getByRole('link', { name: 'For independent providers Explore the provider demo' });
  expect(providers).toHaveAttribute('href', '/join');
  expect(providers).toHaveTextContent('sample information only');
  expect(providers).toHaveTextContent('not live onboarding or a promise of jobs or earnings');
});

it('lets homeowners open the service-request path using the keyboard', async () => {
  show();
  const user = userEvent.setup();
  await user.tab();
  expect(screen.getByRole('link', { name: 'For homeowners Request a service' })).toHaveFocus();
  await user.keyboard('{Enter}');
  expect(screen.getByRole('heading', { name: 'Service request' })).toBeVisible();
});

it('lets providers open their separate demo path', async () => {
  show();
  await userEvent.setup().click(screen.getByRole('link', { name: 'For independent providers Explore the provider demo' }));
  expect(screen.getByRole('heading', { name: 'Provider demo' })).toBeVisible();
});
