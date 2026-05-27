export const modules = [
  {
    number: '01',
    title: 'Agenda inteligente',
    description:
      'Agendamentos recorrentes, registro de faltas e comunicação automática com o paciente via WhatsApp. Cada profissional gerencia a própria agenda do celular, tablet ou notebook.',
  },
  {
    number: '02',
    title: 'Prontuário eletrônico',
    description:
      'Registre informações, anexe imagens e exames para acompanhar todo o histórico do paciente. Compartilhe o prontuário com outros profissionais da clínica para um atendimento mais completo.',
  },
  {
    number: '03',
    title: 'Controle de consultas',
    description:
      'Gestão de horários com histórico dos últimos atendimentos, planos e convênios. Cada consulta vinculada ao prontuário e ao financeiro, sem retrabalho de digitação.',
  },
  {
    number: '04',
    title: 'Orçamentos e caixa',
    description:
      'Gere orçamentos para o paciente avaliar o tratamento e mantenha o caixa separado entre clínica e profissional. Registre também a venda de itens comercializados.',
  },
  {
    number: '05',
    title: 'Controle financeiro',
    description:
      'Menos burocracia, papel e planilha para acompanhar receita, despesas e relatórios. Tudo automático e personalizado para a necessidade da sua clínica.',
  },
  {
    number: '06',
    title: 'Documentos fiscais',
    description:
      'NFSe integrada com a maioria das prefeituras do Brasil, atendendo à legislação de todos os estados. Entrada de notas via XML, sem digitação.',
  },
] as const;

export type GinteClinicaModule = (typeof modules)[number];
export type GinteClinicaModuleNumber = GinteClinicaModule['number'];
