import Link from 'next/link';
import StackedCta from '@/components/StackedCta';

export function FreeTrialCta({ title = 'Start your free 24-hour trial' }: { title?: string }) {
  return (
    <div className="card my-8 p-6 text-center">
      <h2 className="text-2xl text-slate-900">{title}</h2>
      <p className="mt-2 text-slate-600">No card details needed. Test every channel, every sport and every movie on your own TV first.</p>
      <div className="mx-auto mt-5 max-w-sm">
        <StackedCta />
      </div>
      <p className="mt-3 text-sm text-slate-500">
        Or see <Link href="/plans" className="font-bold text-brand-dark">all plans &amp; prices</Link> first.
      </p>
    </div>
  );
}

export function PricingTableMini() {
  return (
    <div className="my-8">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-[#ecfeff] text-left text-brand-dark">
            <th className="border border-slate-200 p-3">Plan</th>
            <th className="border border-slate-200 p-3">Channels</th>
            <th className="border border-slate-200 p-3">VOD</th>
            <th className="border border-slate-200 p-3">Quality</th>
            <th className="border border-slate-200 p-3">Price</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-slate-200 p-3 font-bold text-slate-900">Basic — 12 months</td>
            <td className="border border-slate-200 p-3">10,000+</td>
            <td className="border border-slate-200 p-3">80,000</td>
            <td className="border border-slate-200 p-3">HD / FHD</td>
            <td className="border border-slate-200 p-3">$59.99</td>
          </tr>
          <tr>
            <td className="border border-slate-200 p-3 font-bold text-slate-900">Premium — 12 months</td>
            <td className="border border-slate-200 p-3">57,000+</td>
            <td className="border border-slate-200 p-3">185,000</td>
            <td className="border border-slate-200 p-3">HD / FHD / 4K / 8K</td>
            <td className="border border-slate-200 p-3">$99.99</td>
          </tr>
        </tbody>
      </table>
      <p className="mt-2 text-sm text-slate-500">
        Basic from $14.99/month, Premium from $19.99/month. Premium multi-device: 2 devices $159.99, 3 devices $224.99, 4 devices $269.99 per year.
      </p>
      <div className="mx-auto mt-6 max-w-sm">
        <StackedCta />
      </div>
    </div>
  );
}

export function StartGuide() {
  const steps = [
    { n: '1', t: 'Start your free trial', d: 'Message us on WhatsApp — activation takes a few minutes, no card details needed.' },
    { n: '2', t: 'Install your player app', d: 'Firestick: IBO Pro Player via Downloader (ask on WhatsApp for the current code). Smart TV, Android, iOS and more — see the install page.' },
    { n: '3', t: 'Watch everything', d: 'Log in with the details we send you and enjoy 57,000+ channels and 185,000+ movies and series.' },
  ];
  return (
    <section aria-label="How to start" className="my-8">
      <h2 className="text-2xl text-slate-900">Get started in 3 steps</h2>
      <ol className="mt-4 space-y-4">
        {steps.map((s) => (
          <li key={s.n} className="flex gap-4">
            <span className="font-display text-3xl font-bold grad-text">{s.n}</span>
            <span>
              <span className="block font-bold text-slate-900">{s.t}</span>
              <span className="mt-1 block text-sm text-slate-500">{s.d}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
