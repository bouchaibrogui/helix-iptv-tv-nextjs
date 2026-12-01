'use client';

import { useState } from 'react';
import StackedCta from '@/components/StackedCta';
import { waLink } from '@/lib/site';

const RESELLER = {
  Basic: [
    { credits: 12, months: '12 months', price: 20 },
    { credits: 120, months: '120 months', price: 200 },
    { credits: 240, months: '240 months', price: 400 },
  ],
  Premium: [
    { credits: 12, months: '12 months', price: 40 },
    { credits: 120, months: '120 months', price: 400 },
    { credits: 240, months: '240 months', price: 800 },
  ],
};

const PREMIUM_FEATURES = [
  'Full HD / 4K quality',
  '57,000+ channels',
  '185,000+ movies & 49,000+ series',
  'All sports & PPV',
  'Priority anti-freeze servers',
  'White-label system for sub-resellers',
  'Priority support 24/7',
];

export default function ResellerSection() {
  const [premium, setPremium] = useState(true);
  // SEO: both tiers are always in the DOM so crawlers see Basic AND Premium
  // credit prices; the inactive tier is CSS-hidden + aria-hidden.
  const packsList = (isPremium: boolean) => {
    const tier = isPremium ? 'Premium' : 'Basic';
    const packs = isPremium ? RESELLER.Premium : RESELLER.Basic;
    return (
      <div className="space-y-4">
        {packs.map((p) => (
          <article key={`${tier}-${p.credits}`} className="card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-3xl font-bold text-slate-900">{p.credits} credits <span className="text-lg font-normal text-slate-600">= {p.months}</span></p>
              <p className="mt-1 font-display text-2xl font-bold grad-text">${p.price}</p>
            </div>
            <a
              href={waLink(`Hello Helix IPTV, I want to order ${p.credits} ${tier} reseller credits ($${p.price}).`)}
              className="grad-btn block rounded-full px-6 py-3 text-center text-sm font-bold sm:w-64"
            >
              ORDER {p.credits} CREDITS
            </a>
          </article>
        ))}
      </div>
    );
  };
  return (
    <>
      <div className="mb-8 flex items-center justify-center gap-3">
        <button onClick={() => setPremium(false)} className={`rounded-full px-5 py-2 text-sm font-bold ${!premium ? 'grad-btn' : 'border border-slate-300 text-slate-600'}`} aria-pressed={!premium}>BASIC</button>
        <button onClick={() => setPremium(true)} className={`rounded-full px-5 py-2 text-sm font-bold ${premium ? 'grad-btn' : 'border border-slate-300 text-slate-600'}`} aria-pressed={premium}>PREMIUM</button>
      </div>
      <div className={premium ? '' : 'hidden'} aria-hidden={!premium}>
        {packsList(true)}
      </div>
      <div className={!premium ? '' : 'hidden'} aria-hidden={premium}>
        {packsList(false)}
      </div>
      <p className="mt-4 text-center text-sm text-slate-500">Minimum order: 120 credits on either panel. 1 credit = 1 month = 1 device.</p>
      {premium && (
        <section className="mx-auto mt-10 max-w-3xl">
          <h2 className="text-center text-2xl text-slate-900">Premium panel features</h2>
          <ol className="mt-4 space-y-2">
            {PREMIUM_FEATURES.map((f, i) => (
              <li key={f} className="flex gap-3 text-sm text-slate-700">
                <span className="font-display font-bold grad-text">{i + 1}.</span>
                <span>✓ {f}</span>
              </li>
            ))}
          </ol>
        </section>
      )}
      <div className="mx-auto mt-10 max-w-3xl text-center">
        <h2 className="text-2xl font-bold text-slate-900">New to Helix IPTV?</h2>
        <p className="mt-2 text-sm text-slate-500">Try the service yourself first — free for 24 hours — or buy a subscription for your own TV.</p>
        <div className="mx-auto mt-5 max-w-sm">
          <StackedCta />
        </div>
      </div>
    </>
  );
}
