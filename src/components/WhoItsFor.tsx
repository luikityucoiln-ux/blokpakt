import { ArrowUpRight, House, Route } from 'lucide-react';
import { Link } from 'react-router';

const audiences = [
  {
    id: 'homeowners',
    title: 'For homeowners',
    description: 'Need help with lawn care, gutter cleaning, or pressure washing? Tell us what your property needs, and an operator will review availability, scope, price, and timing with you.',
    status: 'US pilot · manual review',
    note: 'A request is not a confirmed booking. Coverage and provider availability must be agreed.',
    href: '/request-service',
    action: 'Request a service',
    icon: House,
    color: 'border-primary/15 bg-primary/5',
    iconColor: 'bg-primary text-primary-foreground',
  },
  {
    id: 'providers',
    title: 'For independent providers',
    description: 'Provide local home services? Explore our idea for bringing nearby jobs together, with the aim of reducing travel between scattered appointments.',
    status: 'Provider demo',
    note: 'Explore the concept with sample information only. This is not live onboarding or a promise of jobs or earnings.',
    href: '/join',
    action: 'Explore the provider demo',
    icon: Route,
    color: 'border-accent/20 bg-accent/5',
    iconColor: 'bg-accent text-white',
  },
];

export default function WhoItsFor() {
  return (
    <section aria-labelledby="who-its-for-heading" className="bg-background py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Who it&apos;s for</p>
        <h2 id="who-its-for-heading" className="mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">One neighborhood. Two ways to take part.</h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">Whether you need a hand at home or provide the service, start with the path that fits you.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {audiences.map((audience) => (
            <Link
              key={audience.id}
              to={audience.href}
              aria-labelledby={`${audience.id}-heading ${audience.id}-action`}
              className={`group flex min-w-0 flex-col rounded-[2rem] border p-6 transition-shadow hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 sm:p-8 ${audience.color}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${audience.iconColor}`}>
                  <audience.icon size={32} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="rounded-full border border-primary/15 bg-background px-3 py-1.5 text-xs font-semibold text-primary">{audience.status}</span>
              </div>
              <h3 id={`${audience.id}-heading`} className="mt-6 text-2xl font-extrabold text-primary">{audience.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">{audience.description}</p>
              <p className="mb-6 mt-4 text-xs leading-relaxed text-muted-foreground">{audience.note}</p>
              <span id={`${audience.id}-action`} className="mt-auto inline-flex min-h-11 items-center justify-between gap-4 border-t border-primary/10 pt-5 text-sm font-bold text-primary group-hover:underline">
                {audience.action}<ArrowUpRight size={20} className="shrink-0" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
