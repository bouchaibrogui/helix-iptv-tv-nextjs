'use client';

import { useState } from 'react';
import StackedCta from '@/components/StackedCta';
import { BASIC_FEATURES, BASIC_PLANS, PREMIUM_FEATURES, PREMIUM_PLANS } from '@/lib/site';

function Crown() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M3 17h18M4 17l-1.2-8L8 13l4-7 4 7 5.2-4L20 17" />
    </svg>
  );
}

function planBadge(name: string): string | undefined {
  if (name === '3 months') return 'Save 17%';
  if (name === '6 months') return 'Best value';
  if (name === '12 months') return 'MOST POPULAR';
  return undefined;
}

// Minimal single-column: each plan is one stacked full-width row.
function PlanRow({ tier, name, price, perMonth, baseMonthly, features, badge }: {
  tier: 'Basic' | 'Premium'; name: string; price: number; perMonth?: string; baseMonthly: string; features: string[]; badge?: string;
}) {
  const [whole, cents] = price.toFixed(2).split('.');
  return (
    <article className="card flex flex-col gap-5 p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-bold uppercase tracking-wide text-slate-900">{tier} — {name}</h3>
          {perMonth && <p className="mt-1 text-xs text-slate-500">{perMonth} (instead of {'$'}{baseMonthly}/mo)</p>}
          {badge && (
            <p className="mt-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-brand/15 px-3 py-1 text-xs font-bold text-brand-dark">
                {badge === 'MOST POPULAR' && <Crown />}{badge}
              </span>
            </p>
          )}
        </div>
        <p className="text-slate-900">
          <span className="align-top text-lg font-bold">$</span>
          <span className="font-display text-5xl font-bold leading-none">{whole}</span>
          <span className="text-lg font-bold">.{cents}</span>
        </p>
      </div>
      <ul className="grid gap-1 text-sm text-slate-600 sm:grid-cols-2">
        {features.map((f) => <li key={f}>✓ {f}</li>)}
      </ul>
      <StackedCta buyLabel={`BUY NOW — $${price.toFixed(2)}`} trialLabel="START FREE TRIAL" className="sm:mx-auto sm:w-80" />
      <p className="text-center text-xs text-slate-500">
        Try free for 24 hours first — no card needed — or buy now. Both are one click.
      </p>
    </article>
  );
}

export default function PricingSection() {
  const [premium, setPremium] = useState(true);
  // SEO: both tiers are always in the DOM so crawlers see Basic AND Premium
  // prices; the inactive tier is CSS-hidden + aria-hidden (same fix as 4kmediatv.com).
  const tierRows = (isPremium: boolean) => {
    const plans = isPremium ? PREMIUM_PLANS : BASIC_PLANS;
    const features = isPremium ? PREMIUM_FEATURES : BASIC_FEATURES;
    const tier = isPremium ? 'Premium' : 'Basic';
    const baseMonthly = isPremium ? '19.99' : '14.99';
    return (
      <div className="space-y-4">
        {plans.map((p) => (
          <PlanRow key={`${tier}-${p.name}`} tier={tier} name={p.name} price={p.price} perMonth={p.perMonth} baseMonthly={baseMonthly} features={features} badge={planBadge(p.name)} />
        ))}
      </div>
    );
  };
  return (
    <section aria-label="Pricing plans">
      <div className="mb-8 flex justify-center">
        <div className="inline-flex rounded-full border border-slate-300 bg-slate-100 p-1">
          <button onClick={() => setPremium(false)} className={`rounded-full px-5 py-2 text-sm font-bold ${!premium ? 'grad-btn' : 'text-slate-600'}`} aria-pressed={!premium}>
            BASIC
          </button>
          <button onClick={() => setPremium(true)} className={`rounded-full px-5 py-2 text-sm font-bold ${premium ? 'grad-btn' : 'text-slate-600'}`} aria-pressed={premium}>
            PREMIUM
          </button>
        </div>
      </div>
      <div className={premium ? '' : 'hidden'} aria-hidden={!premium}>
        {tierRows(true)}
      </div>
      <div className={!premium ? '' : 'hidden'} aria-hidden={premium}>
        {tierRows(false)}
      </div>
    </section>
  );
}
