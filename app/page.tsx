import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import StackedCta from '@/components/StackedCta';
import PricingSection from '@/components/PricingSection';
import ArticleCard from '@/components/ArticleCard';
import { ARTICLES, FULL_ARTICLES } from '@/lib/articles';
import { CHANNELS, HOME_FAQ } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Helix IPTV | 57,000+ Channels in 4K',
  },
  description:
    'Premium IPTV in the USA: 57,000+ channels, 185,000+ movies, 49,000+ series in 4K and 8K. NFL, NBA, UFC PPV, Champions League, HBO and Starz. Free trial.',
  alternates: { canonical: 'https://helix-iptv-tv.com/', languages: { en: 'https://helix-iptv-tv.com/' } },
};

const returnPolicy7 = {
  '@type': 'MerchantReturnPolicy',
  applicableCountry: 'US',
  returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
  merchantReturnDays: 7,
  returnFees: 'https://schema.org/FreeReturn',
  returnMethod: 'https://schema.org/ReturnByMail',
};
const returnPolicy30 = { ...returnPolicy7, merchantReturnDays: 30 };
const digitalDelivery = {
  '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'USD' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US' },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 0, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
  },
};

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Helix IPTV Premium IPTV Subscription',
  description: 'Premium IPTV subscription with 57,000+ channels, 185,000+ movies and 49,000+ series in 4K and 8K.',
  image: 'https://helix-iptv-tv.com/hero-helix.jpg',
  brand: { '@type': 'Brand', name: 'Helix IPTV' },
  offers: [
    { '@type': 'Offer', name: 'Basic 1 month', price: '14.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 3 months', price: '24.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 6 months', price: '39.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months', price: '59.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 2 devices', price: '109.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 3 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Basic 12 months 4 devices', price: '199.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 1 month', price: '19.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 3 months', price: '49.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 6 months', price: '79.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy7, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months', price: '99.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 2 devices', price: '159.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 3 devices', price: '224.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
    { '@type': 'Offer', name: 'Premium 12 months 4 devices', price: '269.99', priceCurrency: 'USD', availability: 'https://schema.org/InStock', hasMerchantReturnPolicy: returnPolicy30, shippingDetails: digitalDelivery },
  ],
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Helix IPTV',
  url: 'https://helix-iptv-tv.com/',
  logo: 'https://helix-iptv-tv.com/logo-helix.svg',
  description: 'Premium IPTV subscription for the USA: 57,000+ live channels, 185,000+ movies and 49,000+ series in 4K and 8K, with a free 24-hour trial.',
  email: 'info@helix-iptv-tv.com',
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: 'info@helix-iptv-tv.com',
    availableLanguage: ['English'],
  },
};

export default function Home() {
  const featured = FULL_ARTICLES.slice(0, 6);
  return (
    <>
      <JsonLd data={[productJsonLd, faqJsonLd, organizationJsonLd]} />
      {/* HERO — minimal text-only hero, small image below */}
      <section className="mx-auto max-w-3xl px-4 pb-12 pt-16 text-center sm:pt-20">
        <p className="text-xs font-bold tracking-[0.3em] text-brand-dark sm:text-sm">MORE THAN 185,000+ STREAMS</p>
        <h1 className="mt-4 font-display text-5xl font-bold leading-[1.08] tracking-wide text-slate-900 sm:text-6xl">
          Catch every game, <span className="grad-text">every show, live</span>
          <span className="mt-2 block text-[0.58em] leading-[1.3] text-slate-700">— Helix IPTV in 4K &amp; 8K</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
          57,000+ live channels, 185,000+ movies and 49,000+ series in HD, Full HD, 4K and 8K — on every screen you own. ABC, NBC, CBS, FOX, ESPN, NFL Network, HBO, Showtime, Starz, NFL, NBA, UFC PPV and Champions League in one subscription. Try before you pay: test everything free for 24 hours, no card details needed.
        </p>
        <div className="mx-auto mt-8 max-w-sm">
          <StackedCta />
        </div>
        <p className="mt-4 text-sm text-slate-500">✓ No card details needed &nbsp;•&nbsp; ✓ Free 24-hour trial &nbsp;•&nbsp; ✓ Cancel anytime</p>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600">Worried it might be a scam, or that the quality will not hold up? You pay nothing first. Test the real service for 24 hours, see the channels and the picture with your own eyes, then decide. No pressure, no card, walk away anytime.</p>
        <div className="mt-10 overflow-hidden rounded-xl">
          <Image src="/hero-helix.jpg" alt="Helix IPTV — 4K sports and movies at home" width={1200} height={675} className="w-full object-cover" priority />
        </div>
        <p className="mt-6 text-sm text-slate-500">
          <Link href="/plans" className="font-bold text-brand-dark">See plans &amp; prices →</Link>
        </p>
      </section>

      {/* STATS — one plain line */}
      <section className="mx-auto max-w-3xl px-4 py-8 text-center" aria-label="Service statistics">
        <p className="text-lg font-semibold text-slate-900">57,000+ live channels · 185,000+ movies &amp; series · 49,000+ series · WhatsApp support</p>
      </section>

      {/* CHANNELS — plain list */}
      <section className="mx-auto max-w-3xl px-4 py-8" aria-label="Channels">
        <p className="text-center text-sm leading-relaxed text-slate-600">{CHANNELS.join(' · ')}</p>
      </section>

      {/* PRICING */}
      <section className="mx-auto max-w-3xl px-4 py-14">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-[#e07b00]">OUR IPTV PLANS</p>
        <h2 className="mt-2 text-center font-display text-4xl font-bold text-slate-900">Try it free. <span className="grad-text">Pay only when convinced.</span></h2>
        <p className="mt-2 text-center text-slate-500">Pick a plan — every row has Buy Now on top and a free trial underneath, both on WhatsApp.</p>
        <div className="mt-8"><PricingSection /></div>
      </section>

      {/* TRUST — TRY BEFORE YOU PAY */}
      <section className="mx-auto max-w-3xl px-4 py-14">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-[#e07b00]">TRY BEFORE YOU PAY</p>
        <h2 className="mt-2 text-center text-3xl font-bold text-slate-900">Try it free. Pay nothing. Test free for 24 hours and get 100% convinced — only then subscribe.</h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-slate-500">Get a completely free 24-hour trial — every channel, every movie, every game. No card details needed.</p>
        <ol className="mx-auto mt-8 max-w-2xl space-y-5 text-left">
          {[
            ['No card details needed', 'Start the free trial with no payment information.'],
            ['Free 24-hour trial first', 'Test every channel, every sport and every movie free for 24 hours before you pay anything.'],
            ['WhatsApp support', 'A real person answers on WhatsApp, including free remote installation help.'],
            ['Cancel anytime', 'No lock-in. Your plan ends when you say so.'],
          ].map(([t, d], i) => (
            <li key={t} className="flex gap-4">
              <span className="font-display text-3xl font-bold grad-text">{i + 1}</span>
              <span>
                <span className="block font-bold text-slate-900">{t}</span>
                <span className="mt-1 block text-sm text-slate-500">{d}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="mx-auto mt-8 max-w-sm"><StackedCta /></div>

      </section>

      {/* WHY US */}
      <section className="mx-auto max-w-3xl px-4 py-14">
        <h2 className="text-center text-3xl font-bold text-slate-900">Why Helix IPTV</h2>
        <ol className="mx-auto mt-8 max-w-2xl space-y-5 text-left">
          {[
            ['Premium sports & PPV', 'NFL Sunday Ticket games, NBA, UFC and boxing pay-per-views, Champions League and every major league — included in Premium, no extra pay-per-view fees.'],
            ['True 4K & 8K', 'Premium streams in HD, Full HD, 4K and 8K on Firestick 4K Max, Apple TV 4K, Nvidia Shield and Smart TVs.'],
            ['WhatsApp support', 'A real person answers on WhatsApp, in English — including free remote installation help.'],
          ].map(([t, d], i) => (
            <li key={t} className="flex gap-4">
              <span className="font-display text-3xl font-bold grad-text">{i + 1}</span>
              <span>
                <span className="block font-bold text-slate-900">{t}</span>
                <span className="mt-1 block text-sm text-slate-500">{d}</span>
              </span>
            </li>
          ))}
        </ol>

      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-14">
        <h2 className="text-center text-3xl font-bold text-slate-900">Frequently asked questions</h2>
        <div className="mt-8 space-y-4">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="card p-5">
              <summary className="cursor-pointer font-semibold text-slate-900">{f.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-sm"><StackedCta /></div>
      </section>

      {/* LATEST GUIDES */}
      <section className="mx-auto max-w-3xl px-4 py-14">
        <p className="text-center text-sm font-bold tracking-[0.25em] text-[#e07b00]">PREMIUM IPTV GUIDES</p>
        <h2 className="mt-2 text-center text-3xl font-bold text-slate-900">Latest premium guides</h2>
        <p className="mt-2 text-center text-slate-500">{ARTICLES.length} guides on premium IPTV in the USA — 4K, sports, PPV, setup and troubleshooting.</p>
        <div className="mt-8 space-y-5">
          {featured.map((a) => <ArticleCard key={a.slug} article={a} />)}
        </div>
        <p className="mt-8 text-center"><Link href="/blog" className="font-bold text-brand-dark">See all guides →</Link></p>
      </section>
    </>
  );
}
