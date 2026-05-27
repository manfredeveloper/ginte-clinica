import { Check } from 'lucide-react';

import { PrescricaoMock } from './prescricao-mock';

const BULLETS = [
  'Assinatura digital com validade legal em todo o Brasil',
  'Base de medicamentos atualizada automaticamente',
  'Integração automática com o prontuário do paciente',
  'Envio da receita por WhatsApp ou e-mail em um clique',
] as const;

export function GinteClinicaPrescricaoPreview() {
  return (
    <section
      id="prescricao"
      className="scroll-mt-24 py-24"
      data-testid="ginte-clinica-prescricao-section"
    >
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <p
              className="text-muted-foreground/80 font-mono text-xs tracking-[0.25em] uppercase"
              data-testid="ginte-clinica-prescricao-kicker"
            >
              PRESCRIÇÃO DIGITAL · MEMED
            </p>
            <h2
              className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl"
              data-testid="ginte-clinica-prescricao-heading"
            >
              Receita com validade legal direto do prontuário
            </h2>
            <p
              className="text-muted-foreground text-base/relaxed"
              data-testid="ginte-clinica-prescricao-description"
            >
              Integração nativa com a Memed. O médico prescreve dentro do sistema, o paciente recebe
              a receita digital com assinatura eletrônica válida. Sem papel, sem risco de erro.
            </p>
            <ul className="space-y-3" data-testid="ginte-clinica-prescricao-bullets">
              {BULLETS.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <Check className="text-primary mt-0.5 size-5 shrink-0" aria-hidden="true" />
                  <span className="text-muted-foreground text-sm/relaxed">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
          <div data-testid="ginte-clinica-prescricao-mock-wrapper">
            <PrescricaoMock />
          </div>
        </div>
      </div>
    </section>
  );
}
