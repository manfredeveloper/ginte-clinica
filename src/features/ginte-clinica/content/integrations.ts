// Integrações listadas com base no PDF Ginte Clínica. Mistura SaaS externos
// (Memed, WhatsApp) com integrações governamentais e canais centrais do
// produto. Sem inventar parceiros que não estejam documentados.
export const integrations = [
  {
    id: 'memed',
    name: 'Memed',
    description: 'Prescrição digital com validade legal.',
    status: 'active',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    description: 'Confirmações e comunicação com o paciente.',
    status: 'active',
  },
  {
    id: 'nfse',
    name: 'NFSe nacional',
    description: 'Emissão integrada com prefeituras do Brasil.',
    status: 'active',
  },
  {
    id: 'receita-federal',
    name: 'Receita Federal',
    description: 'Entrada de notas via XML, sem digitar.',
    status: 'active',
  },
] as const;

export type GinteClinicaIntegration = (typeof integrations)[number];
export type GinteClinicaIntegrationId = GinteClinicaIntegration['id'];
export type GinteClinicaIntegrationStatus = GinteClinicaIntegration['status'];
