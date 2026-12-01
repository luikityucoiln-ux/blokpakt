import { Helmet } from '@dr.pogodin/react-helmet';
import { ArrowDown, ArrowUpRight, Check, CreditCard, Flag, House, MessageCircle, Route, Sprout, Wallet } from 'lucide-react';
import { Link } from 'react-router';

const milestones = [
  {
    id: 'first-step',
    icon: Sprout,
    status: 'Built · launch checks pending',
    title: 'Private service requests',
    description: 'A small, useful beginning: verified email sign-in, private requests, and a person to review the details.',
    details: ['Verified email access', 'Private customer records', 'Operator-led review and confirmation'],
    condition: 'These tools are implemented. Deployment checks, service coverage, providers, quotes, and dates still need manual verification.',
  },
  {
    id: 'payments',
    icon: CreditCard,
    status: 'Next priority',
    title: 'Online payments & platform fees',
    description: 'Make payment part of the service, not a separate conversation. Stripe payments and a platform commission are required parts of our model.',
    details: ['Review and accept a clear quote', 'Pay in full before service', 'Record payment and platform fees'],
    condition: 'Before launch: agree commission, processing-fee responsibility, cancellation and refund rules, then implement and test the payment flow.',
  },
  {
    id: 'provider-tools',
    icon: Route,
    status: 'Future direction',
    title: 'Better tools for local providers',
    description: 'Build on what the pilot teaches us, with approved provider access and a clearer record of work at each home.',
    details: ['Approved provider access', 'Protected before-and-after evidence', 'Customer-approved scope changes'],
    condition: 'Provider eligibility, access controls, and the service lifecycle need to be verified. Existing provider screens are demos, not live tools.',
  },
  {
    id: 'service-updates',
    icon: MessageCircle,
    status: 'Future direction',
    title: 'Stay in the loop',
    description: 'Explore service updates and booking-scoped messages, so households and providers can coordinate without sharing private contact details.',
    details: ['Private booking conversations', 'Clear service-status updates', 'Optional notifications with consent'],
    condition: 'Build only after secure booking membership and reliable event handling are in place. Live tracking and automatic notifications are not enabled.',
  },
];

export default function RoadmapPage() {
  return (
    <>
      <Helmet>
        <title>Our Roadmap | Blokpakt</title>
        <meta name="description" content="Follow Blokpakt from its first service-request tools toward online payments, provider tools, and clearer service updates. Honest milestones, one neighborhood at a time." />
      </Helmet>

      <main className="overflow-hidden bg-background">
        <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
          <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-[36rem] w-[36rem] rounded-full border border-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-64 right-16 h-[36rem] w-[36rem] rounded-full border-[3rem] border-white/[0.03]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:px-8 lg:py-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em]">
                <Sprout size={15} aria-hidden="true" /> The public roadmap
              </p>
              <h1 className="mt-7 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl">Small beginnings.<br /><span className="text-orange-300">A better block</span><br />ahead.</h1>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-white/80">Start with something useful. Learn from real needs. Put resources toward the next thoughtful step. Here&apos;s where we are, and where we want to go.</p>
              <a href="#milestones" className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-orange-200 px-6 py-3 text-sm font-bold text-primary transition-colors hover:bg-orange-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-primary">
                Walk the roadmap <ArrowDown size={17} aria-hidden="true" />
              </a>
              <p className="mt-5 text-xs text-white/65">Manually updated. No live financial feed.</p>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <div className="relative rotate-2 rounded-[2rem] border border-white/20 bg-white/5 p-6 shadow-2xl sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-200">A neighborhood in the making</p>
                  <Flag size={19} className="shrink-0 text-orange-200" aria-hidden="true" />
                </div>
                <div aria-hidden="true" className="relative my-9 grid grid-cols-3 items-center gap-4">
                  <div className="absolute inset-x-5 top-1/2 border-t-2 border-dashed border-orange-200/40" />
                  {[0, 1, 2].map((house) => (
                    <div key={house} className={`relative flex aspect-square items-center justify-center rounded-2xl border ${house === 0 ? 'border-orange-200 bg-orange-200 text-primary' : 'border-white/20 bg-primary text-white/50'}`}>
                      <House size={36} strokeWidth={1.4} />
                    </div>
                  ))}
                </div>
                <div className="flex items-end justify-between gap-5 border-t border-white/15 pt-5">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/60">The starting point</p>
                    <p className="mt-2 text-7xl font-extrabold tracking-tighter text-orange-200">00<span className="ml-2 text-2xl text-white/40">→</span></p>
                  </div>
                  <p className="max-w-36 pb-2 text-sm leading-relaxed text-white/75">Not overnight.<br />One useful step at a time.</p>
                </div>
              </div>
              <p className="mt-6 text-center text-xs text-white/60">Concept illustration, not actual homes or a live service area.</p>
            </div>
          </div>
        </section>

        <section aria-label="Data transparency" className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid overflow-hidden rounded-2xl border border-border bg-card sm:grid-cols-3">
            {['Platform revenue', 'Net profit', 'People using Blokpakt'].map((metric) => (
              <div key={metric} className="border-b border-border px-6 py-5 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{metric}</p>
                <p className="mt-2 text-xl font-bold text-primary">Not connected</p>
                <p className="mt-1 text-xs text-muted-foreground">No verified live data shown</p>
              </div>
            ))}
          </div>
        </section>

        <section id="milestones" aria-labelledby="milestones-heading" className="mx-auto max-w-6xl scroll-mt-32 px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">From the ground up</p>
            <h2 id="milestones-heading" className="mt-3 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">Every step should earn its place.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Funding goals sit above each feature. Target amounts have not been set. Reaching a future goal would help prioritize a build, not automatically launch it.</p>
          </div>

          <div className="relative mt-12 sm:mt-16">
            <div aria-hidden="true" className="absolute bottom-16 left-4 top-6 w-px bg-gradient-to-b from-primary via-accent/50 to-border md:left-1/2" />
            <ol aria-label="Product milestones" className="relative space-y-10 md:space-y-6">
              {milestones.map((milestone, index) => (
                <li key={milestone.id} className="relative grid grid-cols-[2rem_minmax(0,1fr)] gap-x-4 md:grid-cols-[minmax(0,1fr)_5rem_minmax(0,1fr)] md:gap-x-0">
                  <div aria-hidden="true" className="col-start-1 row-start-1 flex justify-center pt-7 md:col-start-2">
                    <span className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-4 border-background text-xs font-bold shadow-sm ${index === 0 ? 'bg-primary text-primary-foreground' : 'bg-orange-200 text-primary'}`}>{String(index).padStart(2, '0')}</span>
                  </div>
                  <article aria-labelledby={`${milestone.id}-heading`} className={`group col-start-2 row-start-1 min-w-0 rounded-[1.5rem] border bg-card p-5 shadow-sm transition-shadow hover:shadow-lg sm:p-7 ${index === 0 ? 'border-primary/30 ring-1 ring-primary/10' : 'border-border'} ${index % 2 === 0 ? 'md:col-start-1' : 'md:col-start-3'}`}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary"><milestone.icon size={14} aria-hidden="true" />{milestone.status}</span>
                      {index === 0 && <span className="text-xs font-bold text-accent">We are here</span>}
                    </div>
                    <div className="mb-6 mt-6 border-b border-border pb-6">
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground"><Wallet size={14} aria-hidden="true" />{index === 0 ? 'The starting point' : 'Funding milestone'}</p>
                      <p className="mt-2 text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">{index === 0 ? 'Stage 00' : 'Not set yet'}</p>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{index === 0 ? 'A product stage, not a revenue or user count.' : 'A financial target will appear here once agreed.'}</p>
                    </div>
                    <h3 id={`${milestone.id}-heading`} className="text-2xl font-extrabold leading-tight tracking-tight text-primary">{milestone.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{milestone.description}</p>
                    <ul className="mt-5 space-y-3">
                      {milestone.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2.5 text-sm text-foreground/80">{index === 0 ? <Check size={16} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" /> : <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full border border-accent" />}<span>{detail}</span></li>
                      ))}
                    </ul>
                    <p className="mt-6 rounded-xl bg-muted/60 p-4 text-xs leading-relaxed text-muted-foreground"><span className="font-bold text-primary">{index === 0 ? 'Before inviting customers: ' : 'What needs to be true: '}</span>{milestone.condition}</p>
                  </article>
                </li>
              ))}
            </ol>
            <div className="relative mx-auto mt-12 flex w-fit items-center gap-2 rounded-full border border-dashed border-primary/25 bg-background px-5 py-3 text-xs font-semibold text-primary"><Sprout size={16} aria-hidden="true" />More steps, when the evidence supports them.</div>
          </div>
        </section>

        <section aria-labelledby="roadmap-principles-heading" className="border-t border-border bg-muted/30 px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Progress without the pretend</p>
              <h2 id="roadmap-principles-heading" className="mt-3 text-3xl font-extrabold tracking-tight text-primary">An honest roadmap.<br />Not a countdown.</h2>
              <Link to="/our-story" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Get to know Blokpakt <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
            <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
              <p><strong className="text-primary">Manual updates, for now.</strong> This page is not connected to Stripe, financial accounts, or usage analytics. Missing figures are not zero revenue, zero profit, or zero users.</p>
              <p><strong className="text-primary">Income is not profit.</strong> Customer payments, platform revenue, provider payouts, payment fees, refunds, and operating costs are different things. Any future financial figures need clear definitions and verified sources.</p>
              <p><strong className="text-primary">Needs before numbers.</strong> Feature order and scope may change as we learn. Funding alone does not replace customer need, provider readiness, privacy, safety, or testing. This is a product direction, not a delivery-date or earnings promise.</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
