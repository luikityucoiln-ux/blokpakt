import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HelmetProvider } from '@dr.pogodin/react-helmet';
import { MemoryRouter } from 'react-router';
import { expect, it } from 'vitest';
import OurStoryPage from '../../pages/our-story';

it('presents About Us with the neighborhood concept, pilot limits, and working navigation', async () => {
  render(<HelmetProvider><MemoryRouter><OurStoryPage /></MemoryRouter></HelmetProvider>);
  expect(screen.getByText('About Us')).toBeVisible();
  await waitFor(() => expect(document.title).toBe('About Us | Blokpakt'));
  expect(screen.getByRole('heading', { level: 1, name: 'Less driving. More work on the block.' })).toBeVisible();
  expect(screen.getByText('Concept illustration, not a live route or service area.')).toBeVisible();
  expect(screen.getByText(/hypotheses to test, not guaranteed savings or earnings/)).toBeVisible();
  const pilot = screen.getByRole('region', { name: 'Our pilot' });
  expect(pilot).toHaveTextContent('Online payments are not yet enabled, and dispatch remains manual.');
  expect(pilot).toHaveTextContent('Stripe online payment and platform commission are required parts of the model');
  expect(pilot).toHaveTextContent('accepted quotes paid in full before service');
  expect(pilot).toHaveTextContent('approved cancellation and refund rules, settled commission and processing-fee responsibility, and a tested payment integration');
  expect(screen.getByRole('link', { name: 'Explore the provider demo' })).toHaveAttribute('href', '/join');
  expect(screen.getByRole('link', { name: 'Explore services' })).toHaveAttribute('href', '/book');
});

it('keeps story questions expandable with the first answer open', async () => {
  render(<HelmetProvider><MemoryRouter><OurStoryPage /></MemoryRouter></HelmetProvider>);
  const user = userEvent.setup();
  const first = screen.getByText('What is Blokpakt?').closest('summary');
  const provider = screen.getByText('What is the provider experience meant to be like?').closest('summary');
  expect(first?.parentElement).toHaveAttribute('open');
  expect(provider?.parentElement).not.toHaveAttribute('open');
  expect(provider).not.toBeNull();
  if (!provider) throw new Error('Provider story summary is missing.');
  await user.click(provider);
  expect(provider?.parentElement).toHaveAttribute('open');
  expect(screen.getByText(/Block claiming, job photos, and earnings screens are currently demo concepts/)).toBeVisible();
});

it('distinguishes scope-based quotes and planned payments from live features and undecided policies', async () => {
  render(<HelmetProvider><MemoryRouter><OurStoryPage /></MemoryRouter></HelmetProvider>);
  const user = userEvent.setup();
  for (const question of [
    'When is the price agreed?',
    'How will online payment work?',
    'What about changes, cancellations, or extra work?',
  ]) {
    const summary = screen.getByText(question).closest('summary');
    if (!summary) throw new Error(`Missing story question: ${question}`);
    expect(summary.parentElement).not.toHaveAttribute('open');
    await user.click(summary);
    expect(summary.parentElement).toHaveAttribute('open');
  }
  expect(screen.getByText(/Submitting a request is not accepting a quote/)).toBeVisible();
  expect(screen.getByText(/Blokpakt is not an hourly-billing service/)).toHaveTextContent('included work, exclusions, the total price, and the service date');
  const payments = screen.getByText(/Stripe online payment is a required part/);
  expect(payments).toBeVisible();
  expect(payments).toHaveTextContent('the customer will accept the quote and pay in full before service');
  expect(payments).toHaveTextContent('not a live payment feature');
  expect(payments).toHaveTextContent('Real payments will remain disabled until cancellation and refund rules, platform commission, and processing-fee responsibility are settled and the payment integration is implemented and tested.');
  const changes = screen.getByText(/Our planned process keeps changes coordinated by an operator/);
  expect(changes).toBeVisible();
  expect(changes).toHaveTextContent('a revised quote and explicit customer approval before work or additional charges');
  expect(changes).toHaveTextContent('Cancellation and refund rules are still being decided');
});

it('records the adopted discount and required commission without inventing eligibility, rates, or profit', async () => {
  render(<HelmetProvider><MemoryRouter><OurStoryPage /></MemoryRouter></HelmetProvider>);
  const user = userEvent.setup();
  for (const question of ['How does neighborhood batching work?', 'How will Blokpakt earn revenue?']) {
    const summary = screen.getByText(question).closest('summary');
    if (!summary) throw new Error(`Missing story question: ${question}`);
    await user.click(summary);
  }
  const batching = screen.getByText(/Our pricing direction includes a 10% neighborhood discount/);
  expect(batching).toBeVisible();
  expect(batching).toHaveTextContent('eligible bookings');
  expect(batching).toHaveTextContent('submitting two requests does not automatically unlock a discount');
  const commission = screen.getByText(/Our model requires a platform commission/);
  expect(commission).toBeVisible();
  expect(commission).toHaveTextContent('commission rate and how payment-processing fees will be allocated are still being decided');
  expect(commission).toHaveTextContent('not a promise of platform profit or provider earnings');
  expect(commission).not.toHaveTextContent('5%');
  expect(commission).not.toHaveTextContent('3%');
  const mission = screen.getByText('Why are we building Blokpakt?').closest('summary');
  expect(mission).toHaveTextContent('10');
  expect(mission).not.toHaveTextContent('010');
});
