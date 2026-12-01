import { BUY_LINK, TRIAL_LINK } from '@/lib/site';

/**
 * The site's only CTA button group (user decision 29 Nov 2026):
 * BUY on top, FREE TRIAL directly underneath, same width, always both.
 */
export default function StackedCta({
  buyLabel = 'BUY NOW',
  trialLabel = 'START FREE 24-HOUR TRIAL',
  compact = false,
  className = '',
}: {
  buyLabel?: string;
  trialLabel?: string;
  compact?: boolean;
  className?: string;
}) {
  const pad = compact ? 'px-4 py-2 text-xs' : 'px-6 py-3 text-sm';
  return (
    <div className={`flex flex-col gap-2 ${className}`} data-cta="stacked">
      <a href={BUY_LINK} data-cta-buy className={`grad-btn block w-full rounded-full text-center font-bold ${pad}`}>
        {buyLabel}
      </a>
      <a href={TRIAL_LINK} data-cta-trial className={`block w-full rounded-full border border-slate-300 bg-white text-center font-bold text-slate-900 ${pad}`}>
        {trialLabel}
      </a>
    </div>
  );
}
