import type { Metadata } from 'next';

import { siteConfig } from '@/config/site';

const title =
  'Ginte Clínica · Sistema para clínicas médicas, odontológicas e veterinárias';
const description =
  'Sistema de gestão para clínicas médicas, odontológicas, veterinárias e consultórios: agendamento online, prontuário eletrônico, prescrição digital Memed, odontograma, fiscal e financeiro. Implantação assistida e suporte em português.';
const canonical = '/ginte-clinica';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical,
  },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: canonical,
    title,
    description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
};
