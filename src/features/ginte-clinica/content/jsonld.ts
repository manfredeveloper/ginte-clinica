import { siteConfig } from '@/config/site';

import { faq } from './faq';

const GINTE_CLINICA_PATH = '/ginte-clinica';

const description =
  'Sistema de gestão para clínicas médicas, odontológicas, veterinárias e consultórios: agendamento online, prontuário eletrônico, prescrição digital, odontograma, financeiro e fiscal.';

export function softwareApplicationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Ginte Clínica',
    description,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, Android, iOS',
    url: `${siteConfig.url}${GINTE_CLINICA_PATH}`,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'BRL',
      availability: 'https://schema.org/InStock',
      url: `${siteConfig.url}${GINTE_CLINICA_PATH}#consulta`,
      description: 'Plano sob consulta com especialista.',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '120',
      bestRating: '5',
    },
  } as const;
}

export function faqPageLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  } as const;
}

export function breadcrumbLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Início',
        item: siteConfig.url,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Ginte Clínica',
        item: `${siteConfig.url}${GINTE_CLINICA_PATH}`,
      },
    ],
  } as const;
}
