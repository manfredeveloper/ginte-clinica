# Ginte Clinica

Landing page do **Ginte Clinica** — sistema para clinicas medicas, odontologicas, veterinarias e consultorios.

## Diferenciais visuais

- **Hero com ProntuarioMock** — mockup de prontuario eletronico com nome do paciente, historico de consultas e badges (Memed ativa, NFSe emitida)
- **Secao exclusiva: Fluxo da Consulta** — timeline vertical alternada de 5 passos (Agendamento > Recepcao > Consulta > Prontuario > Fiscal)
- **Secao exclusiva: Prescricao Digital Memed** — showcase da integracao com mock de receita digital (medicamentos, assinatura eletronica)
- **Sem PDV e Delivery** — secoes removidas (clinicas nao tem caixa registradora nem delivery)

## Modulos do produto

- Agenda inteligente
- Prontuario eletronico
- Controle de consultas
- Orcamentos e caixa
- Controle financeiro
- Documentos fiscais (NFSe)

## Integracoes

Memed, WhatsApp, NFSe Nacional, Receita Federal

## Stack

Next.js 15 (App Router) | TypeScript | Tailwind CSS v4 | shadcn/ui

## Estrutura

```
src/
  app/ginte-clinica/        # Rota da LP
  features/ginte-clinica/   # Componentes e conteudo
    components/             # 17+ componentes (hero, mocks, secoes)
    content/                # Dados (modulos, features, FAQ, SEO, JSON-LD)
  config/ginte-clinica.ts   # WhatsApp, telefone, email
```

---

Desenvolvido por [@manfredeveloper](https://github.com/manfredeveloper)
