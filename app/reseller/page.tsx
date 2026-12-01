import type { Metadata } from 'next';
import JsonLd, { breadcrumbJsonLd } from '@/components/JsonLd';
import ResellerSection from '@/components/ResellerSection';
import TrialBanner from '@/components/TrialBanner';

export const metadata: Metadata = {
  title: 'IPTV Reseller — Basic & Premium',
  description:
    'Become an IPTV reseller in the USA: Basic credits from $20 and Premium credits from $40 for 12 credits. Minimum order 120 credits. White-label panel, support.',
  alternates: { canonical: 'https://helix-iptv-tv.com/reseller', languages: { en: 'https://helix-iptv-tv.com/reseller' } },
};

const resellerJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Helix IPTV Reseller Credits',
  description: 'IPTV reseller credits: 1 credit = 1 month = 1 device. Basic and Premium panels.',
  image: 'https://helix-iptv-tv.com/logo-helix.svg',
  brand: { '@type': 'Brand', name: 'Helix IPTV' },
  offers: [
    { '@type': 'Offer', name: 'Basic 12 credits', price: '20', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 120 credits', price: '200', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Basic 240 credits', price: '400', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 12 credits', price: '40', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 120 credits', price: '400', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
    { '@type': 'Offer', name: 'Premium 240 credits', price: '800', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
  ],
};

export default function ResellerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <JsonLd data={[resellerJsonLd, breadcrumbJsonLd('Reseller Program', '/reseller')]} />
      <h1 className="text-center text-4xl font-bold text-slate-900">Basic &amp; Premium Credits</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
        Start your own IPTV business with our reseller panel. One credit equals one month for one device. Sell subscriptions, manage customers and earn on every line — with a white-label system for sub-resellers on Premium.
      </p>
      <div className="mt-10"><ResellerSection /></div>
      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-2xl text-slate-900">How reseller sales work</h2>
        <ol className="mt-4 space-y-5">
          <li className="flex gap-4"><span className="font-display text-3xl font-bold grad-text">1</span><span><span className="block font-bold text-slate-900">Buy credits</span><span className="mt-1 block text-sm text-slate-500">Order at least 120 credits on WhatsApp. Basic $20 per 12 credits, Premium $40 per 12 credits. A 120-credit order costs $200 on Basic or $400 on Premium; 240 credits cost $400 on Basic or $800 on Premium.</span></span></li>
          <li className="flex gap-4"><span className="font-display text-3xl font-bold grad-text">2</span><span><span className="block font-bold text-slate-900">Create lines</span><span className="mt-1 block text-sm text-slate-500">Use your panel to create 1-, 3-, 6- or 12-month lines for your customers in seconds.</span></span></li>
          <li className="flex gap-4"><span className="font-display text-3xl font-bold grad-text">3</span><span><span className="block font-bold text-slate-900">Earn &amp; grow</span><span className="mt-1 block text-sm text-slate-500">Set your own reseller prices and keep the margin. Premium adds sub-resellers under your panel.</span></span></li>
        </ol>
      </section>
      <TrialBanner title="Try the service yourself first" text="Get a free 24-hour trial and test the quality your customers get — every channel, every movie, every game. No card details needed." />
    </div>
  );
}
