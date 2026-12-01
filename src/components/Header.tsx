'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import StackedCta from '@/components/StackedCta';
import { TRIAL_LINK } from '@/lib/site';

// Minimal header: logo + 3 links + stacked CTA only.
const NAV = [
  { href: '/plans', label: 'PLANS' },
  { href: '/install', label: 'INSTALL' },
  { href: '/blog', label: 'BLOG' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <a
        href={TRIAL_LINK}
        className="block bg-gradient-to-r from-[#ffc93c] via-[#ffa51f] to-[#e07b00] px-4 py-2 text-center text-xs font-bold tracking-wide text-black sm:text-sm"
      >
        TRY BEFORE YOU PAY&nbsp;—&nbsp;<span className="font-semibold">Try it free. Pay only when you&apos;re 100% convinced.</span>
      </a>
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center" aria-label="Helix IPTV home">
          <Image src="/logo-helix.svg" alt="Helix IPTV logo" width={190} height={43} className="h-9 w-auto" priority />
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`text-sm font-semibold tracking-wide ${pathname === n.href ? 'text-brand-dark' : 'text-slate-700 hover:text-slate-900'}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden w-40 md:block">
          <StackedCta compact buyLabel="BUY NOW" trialLabel="FREE TRIAL" className="gap-1.5" />
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="rounded-md border border-slate-300 px-3 py-2 text-slate-900 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          ☰
        </button>
      </div>
      {open && (
        <nav className="border-t border-slate-200 px-4 py-3 md:hidden" aria-label="Mobile navigation">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-2 font-semibold text-slate-800">
              {n.label}
            </Link>
          ))}
          <div className="mt-3 max-w-xs">
            <StackedCta compact buyLabel="BUY NOW" trialLabel="FREE TRIAL" />
          </div>
        </nav>
      )}
    </header>
  );
}
