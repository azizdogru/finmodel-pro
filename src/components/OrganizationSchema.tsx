import React from 'react';

export function OrganizationSchema() {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://finmodel-pro.vercel.app/#organization',
    name: 'FinModelPro',
    url: 'https://finmodel-pro.vercel.app',
    founder: {
      '@type': 'Person',
      name: 'Aziz Dogru',
      honorificSuffix: 'LL.B.',
      jobTitle: 'Founder & Financial Systems Architect',
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Hacettepe University Faculty of Law',
      },
      sameAs: ['https://www.linkedin.com/in/azizdogru/'],
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: 'support@legaldeliveryportal.com',
      url: 'https://finmodel-pro.vercel.app/contact',
      availableLanguage: 'English',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
    />
  );
}
