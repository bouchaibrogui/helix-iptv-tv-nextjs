import Link from 'next/link';
import StackedCta from '@/components/StackedCta';
import { EMAIL, WHATSAPP_DISPLAY } from '@/lib/site';

// Minimal single-block footer: stacked CTA, one inline link row with every
// key page, contact line, and the not-affiliated line.
const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/plans', label: 'Plans & pricing' },
  { href: '/install', label: 'Install' },
  { href: '/installation-help', label: 'Setup help' },
  { href: '/reseller', label: 'Reseller' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/4kmedia-tv', label: '4K IPTV TV' },
  { href: '/refund-policy', label: 'Refund policy' },
  { href: '/disclaimer', label: 'Disclaimer' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Try it free. Pay only when you are 100% convinced.</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-500">
          24 hours of full access — every channel, every sport, every movie. No card details needed, no pressure, cancel anytime.
        </p>
        <div className="mx-auto mt-6 max-w-sm">
          <StackedCta />
        </div>
        <nav aria-label="Footer" className="mt-10 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-slate-500">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-slate-900">
              {l.label}
            </Link>
          ))}
        </nav>
        <p className="mt-6 text-sm text-slate-500">
          WhatsApp {WHATSAPP_DISPLAY} · <a href={`mailto:${EMAIL}`} className="hover:text-slate-900">{EMAIL}</a>
        </p>
        <p className="mt-4 border-t border-slate-100 pt-4 text-xs text-slate-500">
          © 2026 Helix IPTV. All rights reserved. Not affiliated with Helix IPTV — an independent review and setup guide.{' '}
          <Link href="/disclaimer" className="font-semibold hover:text-slate-900">Disclaimer</Link>
        </p>
      </div>
    </footer>
  );
}
