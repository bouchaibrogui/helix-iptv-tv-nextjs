import Link from 'next/link';
import StackedCta from '@/components/StackedCta';

export default function TrialBanner({
  title = 'Try before you pay',
  text = 'Get 24 hours free — every channel, every movie, every game. No card details needed. Subscribe only when you are 100% convinced.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-10" aria-label="Free trial">
      <div className="card p-8 text-center">
        <p className="text-sm font-bold tracking-[0.25em] text-brand-dark">TRY BEFORE YOU PAY</p>
        <h2 className="mt-2 text-3xl font-bold text-slate-900">{title}</h2>
        <p className="mx-auto mt-2 max-w-xl text-slate-600">{text}</p>
        <div className="mx-auto mt-6 max-w-sm">
          <StackedCta />
        </div>
        <p className="mt-4 text-sm text-slate-500">
          Ready to buy now? <Link href="/plans" className="font-bold text-brand-dark">See all plans &amp; prices</Link> — every plan has Buy Now on top and a free trial underneath.
        </p>
        <p className="mt-3 text-xs text-slate-500">
          ✓ No card details needed &nbsp;•&nbsp; ✓ Free 24-hour trial &nbsp;•&nbsp; ✓ Cancel anytime
        </p>
      </div>
    </section>
  );
}
