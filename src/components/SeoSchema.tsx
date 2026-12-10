import React from 'react';

export function SeoSchema() {
  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'FinModelPro',
    description:
      'SBA 7(a) & bank-ready 3-year dynamic financial models with built-in P&L, CapEx schedules, and break-even calculators in Microsoft Excel (.xlsx) and Google Sheets.',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Microsoft Excel, Google Sheets, Apple Numbers',
    url: 'https://finmodel-pro.vercel.app',
    offers: {
      '@type': 'Offer',
      price: '29.00',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: 'https://finmodel-pro.vercel.app/#pricing',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Are these models accepted by SBA lenders and commercial banks?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Our spreadsheets follow standard US Small Business Administration (SBA 7a/504) conventions with 36-month P&L, cash flow, DSCR, and CapEx schedules formatted for commercial underwriting.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are formulas unlocked? Can I edit assumptions in Excel or Google Sheets?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, 100% unlocked. Every workbook ships without password locks or proprietary macros so you can customize revenue drivers, rent, payroll, and startup costs immediately.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
