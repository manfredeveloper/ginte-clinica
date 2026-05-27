export const faq = [
  {
    id: 'q1',
    question: 'Como funciona o prontuário eletrônico?',
    answer:
      'Registre informações, anexe imagens e exames diretamente no prontuário. O histórico completo do paciente fica acessível e pode ser compartilhado com outros profissionais da clínica para atendimento mais ágil.',
  },
  {
    id: 'q2',
    question: 'O sistema emite receita digital?',
    answer:
      'Sim, via integração com a Memed. As receitas têm validade legal, assinatura digital e são geradas direto pelo prontuário, com integração automática no histórico do paciente.',
  },
  {
    id: 'q3',
    question: 'Como funciona o agendamento de retorno?',
    answer:
      'Agendamentos recorrentes vinculados ao protocolo de tratamento. O paciente recebe lembrete via WhatsApp antes da consulta e você registra faltas no sistema para acompanhar adesão ao tratamento.',
  },
  {
    id: 'q4',
    question: 'Posso ter caixa separado entre clínica e profissional?',
    answer:
      'Sim. Controle de caixa separado entre clínica e profissional, com extratos e relatórios individualizados. Ideal para o modelo de "salinha alugada", em que cada especialista atende com a própria contabilidade.',
  },
  {
    id: 'q5',
    question: 'O sistema atende odontologia?',
    answer:
      'Sim. Inclui Odontograma para registro dente a dente, além do prontuário, agenda e financeiro pensados para a especialidade. Também emite receita digital via Memed e nota fiscal de serviço (NFSe).',
  },
  {
    id: 'q6',
    question: 'Como funciona o controle de permissões da equipe?',
    answer:
      'Cadastro ilimitado de colaboradores. Você define o papel de cada um (recepção, médico, secretário, financeiro etc.) e quais funcionalidades ele pode acessar. Cada usuário gerencia a própria agenda.',
  },
] as const;

export type GinteClinicaFaqItem = (typeof faq)[number];
