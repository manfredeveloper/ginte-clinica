export const features = [
  {
    number: '01',
    title: 'Odontograma',
    description:
      'Registro do histórico de cada paciente, dente a dente. Ideal para clínicas odontológicas que precisam acompanhar tratamento e evolução por arcada.',
  },
  {
    number: '02',
    title: 'Prescrição Digital · Memed',
    description:
      'Receitas com validade legal, assinatura digital e integração automática direto no prontuário. Mais segurança para médicos e praticidade para pacientes.',
  },
  {
    number: '03',
    title: 'Comunicação entre equipe',
    description:
      'Canal discreto entre médicos e secretários. O profissional acompanha da própria sala a fila de espera em tempo real, sem precisar consultar a recepção.',
  },
  {
    number: '04',
    title: 'Controle de consultas',
    description:
      'Gestão de horários com histórico dos últimos atendimentos, planos de saúde e convênios. Cada consulta vinculada ao prontuário e ao financeiro.',
  },
  {
    number: '05',
    title: 'Gestão inteligente',
    description:
      'Dashboard interativa com gráficos e relatórios simples de interpretar. Veja faturamento, especialidade mais demandada e ocupação por profissional.',
  },
  {
    number: '06',
    title: 'Painel do Contador',
    description:
      'Seu contador recebe todos os documentos da clínica de forma imediata e gratuita, direto pela plataforma. Sem envio de planilha, fechamento em horas.',
  },
] as const;

export type GinteClinicaFeature = (typeof features)[number];
export type GinteClinicaFeatureNumber = GinteClinicaFeature['number'];
