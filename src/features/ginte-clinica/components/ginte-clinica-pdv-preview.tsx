import { Check } from 'lucide-react';

import { PdvMock } from './pdv-mock';

const BULLETS = [
  'Cabeçalho com convênio, alergias e contraindicações sempre visíveis',
  'Sinais vitais e indicadores destacados quando saem da faixa normal',
  'Histórico clínico cronológico — consulta, exame, evolução em um clique',
  'Prescrição Memed com assinatura digital ICP-BR direto do prontuário',
] as const;

export function GinteClinicaPdvPreview() {
  return (
    <section id="pdv" className="scroll-mt-24 py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <p className="text-muted-foreground/80 font-mono text-xs tracking-[0.25em] uppercase">
              PRONTUÁRIO · HISTÓRICO CLÍNICO
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
              Prontuário que conhece o paciente
            </h2>
            <p className="text-muted-foreground text-base/relaxed">
              Histórico completo do paciente acessível em uma tela: anamnese, exames, evolução,
              prescrição digital e fotos de tratamento. Compartilhável entre médicos e
              consultáveis em consulta de retorno sem trocar de sistema.
            </p>
            <ul className="space-y-3">
              {BULLETS.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <Check className="text-primary mt-0.5 size-5 shrink-0" />
                  <span className="text-muted-foreground text-sm/relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
          <PdvMock />
        </div>
      </div>
    </section>
  );
}
