export const stats = [
  { value: 'Memed', label: 'Prescrição digital integrada' },
  { value: 'NFSe', label: 'Emissão automática' },
  { value: '24/7', label: 'Gestão de plantão' },
  { value: 'BR', label: 'Suporte em português' },
] as const;

export type GinteClinicaStat = (typeof stats)[number];
