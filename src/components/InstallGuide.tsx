'use client';

import { useState } from 'react';
import StackedCta from '@/components/StackedCta';
import { DEVICES } from '@/lib/site';

const EASY = [
  { n: '1', t: 'Free remote installation', d: 'Send your MAC address or device IP — we set everything up for you in a few minutes.' },
  { n: '2', t: 'Works on all devices', d: 'Firestick, Smart TV, Android, iOS, MAG, Enigma2, Windows, Mac, Roku — all supported.' },
  { n: '3', t: 'WhatsApp support 24/7', d: 'Stuck on a step? Send a message and a real person answers on WhatsApp.' },
];

export default function InstallGuide() {
  const [selected, setSelected] = useState(DEVICES[0]);
  return (
    <>
      <div className="mt-8 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Choose your device">
        {DEVICES.map((d) => (
          <button
            key={d.id}
            role="tab"
            aria-selected={selected.id === d.id}
            onClick={() => setSelected(d)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${selected.id === d.id ? 'grad-btn' : 'border border-slate-300 text-slate-600'}`}
          >
            {d.name}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-8 max-w-3xl">
        <section className="card p-6" aria-label="Step-by-step guide">
          <p className="text-xs font-bold tracking-widest text-brand-dark">RECOMMENDED APP: {selected.app.toUpperCase()}</p>
          <h2 className="mt-2 text-2xl text-slate-900">{selected.name}</h2>
          <p className="mt-1 text-sm text-slate-500">{selected.note}</p>
          <ol className="mt-5 space-y-3">
            {selected.steps.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-brand-light to-brand font-display font-bold text-ink">{i + 1}</span>
                <span className="pt-1 text-sm leading-relaxed text-slate-700">{s}</span>
              </li>
            ))}
          </ol>
          <div className="mx-auto mt-6 max-w-sm">
            <StackedCta buyLabel="BUY NOW" trialLabel="GET FREE HELP ON WHATSAPP" />
          </div>
        </section>
      </div>

      <section className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-center text-3xl font-bold text-slate-900">Installation — easier than ever</h2>
        <ol className="mt-8 space-y-5">
          {EASY.map((c) => (
            <li key={c.n} className="flex gap-4">
              <span className="font-display text-3xl font-bold grad-text">{c.n}</span>
              <span>
                <span className="block text-lg font-bold text-slate-900">{c.t}</span>
                <span className="mt-1 block text-sm text-slate-500">{c.d}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="mx-auto mt-8 max-w-sm">
          <StackedCta trialLabel="START 24H FREE TRIAL — NO CARD NEEDED" />
        </div>
      </section>
    </>
  );
}
