import {
  GinteClinicaCta,
  GinteClinicaDashboardPreview,
  GinteClinicaFaq,
  GinteClinicaFeatures,
  GinteClinicaFluxoConsulta,
  GinteClinicaHero,
  GinteClinicaIntegrations,
  GinteClinicaModules,
  GinteClinicaPrescricaoPreview,
  GinteClinicaStats,
  GinteClinicaTestimonials,
} from '@/features/ginte-clinica';
import {
  breadcrumbLd,
  faqPageLd,
  softwareApplicationLd,
} from '@/features/ginte-clinica/content/jsonld';

export { metadata } from '@/features/ginte-clinica/content/seo';

export default function GinteClinicaPage() {
  return <GinteClinicaLandingShell />;
}

async function GinteClinicaLandingShell() {
  'use cache';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd()) }}
      />
      <GinteClinicaHero />
      <GinteClinicaStats />
      <GinteClinicaModules />
      <GinteClinicaFluxoConsulta />
      <GinteClinicaPrescricaoPreview />
      <GinteClinicaFeatures />
      <GinteClinicaIntegrations />
      <GinteClinicaDashboardPreview />
      <GinteClinicaTestimonials />
      <GinteClinicaFaq />
      <GinteClinicaCta />
    </>
  );
}
