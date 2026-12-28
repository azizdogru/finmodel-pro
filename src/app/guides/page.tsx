import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { BookOpen, ArrowRight, Clock, LineChart } from 'lucide-react';
import { FINMODEL_GUIDES } from '@/data/guides';

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://finmodel-pro.vercel.app';

export const metadata: Metadata = {
  title: 'SBA 7(a) Financial Modeling & Unit Economics Guides (2026) | FinModelPro',
  description:
    'Practical financial modeling guides for founders and SBA borrowers: DSCR underwriting math, restaurant prime cost benchmarks, clinic room-capacity models, and SaaS/Shopify cash flow.',
  alternates: { canonical: `${baseUrl}/guides` },
  openGraph: {
    title: 'SBA 7(a) Financial Modeling & Unit Economics Guides | FinModelPro',
    description:
      'Step-by-step financial modeling playbooks for SBA loans, restaurants, medspas, gyms, dental clinics, SaaS, and e-commerce.',
    url: `${baseUrl}/guides`,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'FinModelPro Financial Guides' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
  },
};

export default function FinGuidesIndexPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'FinModelPro Underwriting & Financial Modeling Guides',
    url: `${baseUrl}/guides`,
    dateModified: '2026-12-28',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: FINMODEL_GUIDES.map((g, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${baseUrl}/guides/${g.slug}`,
        name: g.h1,
      })),
    },
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
          <BookOpen className="h-3.5 w-3.5" />
          <span>Underwriting &amp; Unit Economics Library</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
          Financial Modeling, SBA DSCR &amp; Unit Economics Guides
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
          Concrete worked formulas and operating ratios for founders preparing bank-ready 3-year projections: SBA 7(a) DSCR math, hospitality prime cost targets, clinic room-capacity modeling, and SaaS/DTC cash conversion cycles.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {FINMODEL_GUIDES.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guides/${guide.slug}`}
            className="group rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 hover:border-emerald-500/50 transition flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="rounded bg-emerald-500/15 px-2.5 py-0.5 font-semibold text-emerald-300 border border-emerald-500/20">
                  {guide.category}
                </span>
                <span className="inline-flex items-center gap-1 text-zinc-500">
                  <Clock className="h-3.5 w-3.5" />
                  {guide.readTime}
                </span>
              </div>
              <h2 className="text-lg font-bold text-white group-hover:text-emerald-300 transition leading-snug">
                {guide.h1}
              </h2>
              <p className="text-xs text-zinc-400 leading-relaxed">{guide.description}</p>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 group-hover:text-emerald-300">
              <span>Read Modeling Guide</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>

      <section className="rounded-2xl border border-zinc-800 bg-zinc-900/80 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
            <LineChart className="h-4 w-4" />
            <span>48 Unlocked Excel (.xlsx) &amp; Google Sheets Models</span>
          </div>
          <h2 className="text-xl font-bold text-white">Skip Building Formulas From Scratch</h2>
          <p className="text-xs text-zinc-400 max-w-xl leading-relaxed">
            Pick your exact industry workbook with pre-built 3-year monthly P&amp;L, Cash Flow, Debt Amortization, and DSCR underwriting summary tabs.
          </p>
        </div>
        <Link
          href="/#sectors"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-5 py-3 text-xs font-bold text-zinc-950 transition shrink-0"
        >
          <span>Browse 48 Industry Models</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </main>
  );
}
