import { Check } from 'lucide-react';

import { DeliveryBoardMock } from './delivery-board-mock';

const BULLETS = [
  'Grade semanal com slots por profissional · cores indicam especialidade',
  'Tipos diferenciados: consulta, retorno, exame, bloqueio de agenda',
  'Bloqueios visíveis evitam marcação dupla em horários ocupados',
  'Indicador de ocupação por semana — sabe quando puxar campanha',
] as const;

export function GinteClinicaDeliveryPreview() {
  return (
    <section id="delivery" className="scroll-mt-24 py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <DeliveryBoardMock />
          <div className="space-y-6">
            <p className="text-muted-foreground/80 font-mono text-xs tracking-[0.25em] uppercase">
              AGENDA MÉDICA · SEMANA
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
              A semana da clínica em uma única tela
            </h2>
            <p className="text-muted-foreground text-base/relaxed">
              Grade semanal com todos os profissionais, especialidades coloridas e ocupação visível
              em tempo real. Cada slot mostra paciente, tipo e médico — sem trocar de tela, sem
              risco de marcação dupla.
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
        </div>
      </div>
    </section>
  );
}
