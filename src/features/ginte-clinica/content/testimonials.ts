// TODO: substituir por depoimentos reais quando disponíveis. Placeholders
// plausíveis para clínicas médicas, odontológicas, veterinárias e
// consultórios.
export const testimonials = [
  {
    id: 'amanda-derm',
    quote:
      'Prontuário com fotos do antes e depois fica salvo direto no histórico do paciente. Em consulta de revisão, abro a foto e vejo evolução real, não memória.',
    name: 'Dra. Amanda Ribeiro',
    company: 'Clínica Dermatológica Ribeiro',
  },
  {
    id: 'rafael-odonto',
    quote:
      'Odontograma resolveu o que três planilhas não resolviam. Cada dente tem status, foto e procedimento previsto. Auditoria de plano de saúde caiu de horas pra minutos.',
    name: 'Dr. Rafael Tonelli',
    company: 'OdontoForneria',
  },
  {
    id: 'patricia-pediatra',
    quote:
      'Receita pela Memed direto do prontuário. Pais recebem no WhatsApp e farmácia já valida digital. Caderneta de receita perdida virou conversa antiga.',
    name: 'Dra. Patrícia Vellozo',
    company: 'Pediatria Bella',
  },
  {
    id: 'marcio-vet',
    quote:
      'Clínica veterinária com 4 médicos. Cada um vê a fila de espera da própria sala. A recepção parou de bater na porta cada 3 minutos pra avisar quem chegou.',
    name: 'Dr. Márcio Aguiar',
    company: 'Vet Brisa',
  },
  {
    id: 'lara-psico',
    quote:
      'Atendimento online e presencial separados no caixa. Salinha alugada com 5 psicólogos, cada um vê o próprio extrato sem misturar com o da clínica.',
    name: 'Lara Mendonça',
    company: 'Studio Psicologia Lara',
  },
  {
    id: 'gustavo-fisio',
    quote:
      'Lembrete automático via WhatsApp pra sessão de fisio. Paciente em protocolo de 20 sessões nunca mais esquece. Adesão subiu, no-show despencou.',
    name: 'Dr. Gustavo Falcão',
    company: 'Fisio Pé Leve',
  },
  {
    id: 'beatriz-pilates',
    quote:
      'Estúdio de pilates com agenda por aula e por aluno. Configurei pacotes mensais, e o sistema gera a NFSe recorrente sozinho. Eu cuido só do alongamento.',
    name: 'Beatriz Lima',
    company: 'Pilates Bia Studio',
  },
  {
    id: 'ricardo-cirurgia',
    quote:
      'Centro cirúrgico ambulatorial com prontuário pré-op anexado. Anestesista, cirurgião e enfermagem veem o mesmo histórico. Erro de info clínica zerou.',
    name: 'Dr. Ricardo Brito',
    company: 'Centro Cirúrgico Hair Med',
  },
  {
    id: 'yuki-acupuntura',
    quote:
      'Acupuntura é tratamento de protocolo. Cada cliente entra com 10 sessões reservadas direto pelo Link de Agendamento. Confirmação automática via WhatsApp.',
    name: 'Dra. Yuki Tanaka',
    company: 'Acupuntura Hashi',
  },
  {
    id: 'paulo-cardio',
    quote:
      'Consultório de cardiologia com 3 médicos. Cada um tem agenda, prontuário e receita digital própria. Custo do sistema dividido por 3 e produtividade triplicada.',
    name: 'Dr. Paulo Henrique Caetano',
    company: 'CardioCentro Pão Quente',
  },
  {
    id: 'sandra-terapeuta',
    quote:
      'Terapia familiar com agendamento pra casal e individual. Cada modalidade tem prontuário próprio e horário diferente. Calendário deixou de bagunçar minha vida.',
    name: 'Sandra Bertoletti',
    company: 'Sandra Terapias',
  },
  {
    id: 'thiago-nutri',
    quote:
      'Nutricionista com plano alimentar anexado ao prontuário. Cliente vê o plano no celular. Antes eu imprimia 6 páginas por consulta, isso virou link no WhatsApp.',
    name: 'Dr. Thiago Reis',
    company: 'Nutri Studio Reis',
  },
  {
    id: 'eduarda-quiro',
    quote:
      'Quiropraxia com agendamento por região tratada. Histórico de cada coluna fica separado. Voltas de cliente fica linkado ao tratamento anterior.',
    name: 'Eduarda Salles',
    company: 'Quiropraxia Quinto Tempo',
  },
  {
    id: 'wagner-orto',
    quote:
      'Ortodontia com plano de tratamento de 24 meses. O sistema agenda todas as manutenções de uma vez e gera mensalidade automática. Eu fecho consulta sem digitar.',
    name: 'Dr. Wagner Andrade',
    company: 'Ortodontia Andrade',
  },
  {
    id: 'mirela-derm',
    quote:
      'Procedimento estético com foto antes/depois no prontuário. A consulta de retorno fica visual: cliente vê resultado, eu vejo evolução, ninguém discute.',
    name: 'Dra. Mirela Caldas',
    company: 'Dermatologia Mirela',
  },
] as const;

export type GinteClinicaTestimonial = (typeof testimonials)[number];
