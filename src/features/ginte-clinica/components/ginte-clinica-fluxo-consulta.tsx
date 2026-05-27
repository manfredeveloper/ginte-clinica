import { cn } from '@/lib/ui/cn';

const STEPS = [
  {
    number: 1,
    title: 'Agendamento',
    description: 'Paciente escolhe dia, horário e especialidade online',
  },
  {
    number: 2,
    title: 'Recepção',
    description: 'Secretária vê fila de espera em tempo real na recepção',
  },
  {
    number: 3,
    title: 'Consulta',
    description: 'Médico acessa prontuário, registra atendimento e prescreve',
  },
  {
    number: 4,
    title: 'Prontuário',
    description: 'Histórico atualizado com imagens, exames e receitas',
  },
  {
    number: 5,
    title: 'Fiscal',
    description: 'NFSe emitida automaticamente integrada às prefeituras',
  },
] as const;

export function GinteClinicaFluxoConsulta() {
  return (
    <section
      id="fluxo"
      className="scroll-mt-24 py-24"
      data-testid="ginte-clinica-fluxo-section"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <p
            className="text-muted-foreground/80 font-mono text-xs tracking-[0.25em] uppercase"
            data-testid="ginte-clinica-fluxo-kicker"
          >
            FLUXO DA CONSULTA
          </p>
          <h2
            className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl"
            data-testid="ginte-clinica-fluxo-heading"
          >
            Do agendamento à nota fiscal, sem papel
          </h2>
          <p
            className="text-muted-foreground text-base/relaxed"
            data-testid="ginte-clinica-fluxo-description"
          >
            Cada etapa do atendimento clínico conectada. O paciente agenda, o sistema confirma, o
            médico atende, o prontuário é atualizado e a NFSe sai automática.
          </p>
        </div>

        <div
          className="relative mx-auto mt-16 max-w-2xl"
          data-testid="ginte-clinica-fluxo-timeline"
        >
          {/* Vertical dashed line — visible on all screen sizes */}
          <div
            className="absolute top-0 bottom-0 left-4 border-l-2 border-dashed border-border/60 md:left-1/2 md:-translate-x-px"
            aria-hidden="true"
          />

          <ol className="space-y-8">
            {STEPS.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <li
                  key={step.number}
                  className={cn(
                    'relative flex items-start gap-4 pl-12',
                    'md:w-[calc(50%-1.5rem)] md:pl-0',
                    isEven ? 'md:ml-0 md:pr-8 md:text-right' : 'md:ml-auto md:pl-8'
                  )}
                  data-testid={`ginte-clinica-fluxo-step-${step.number}`}
                >
                  {/* Step number dot — absolutely positioned on the center line for desktop */}
                  <span
                    className={cn(
                      'absolute top-0 flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 font-mono text-sm text-primary',
                      'left-0',
                      isEven
                        ? 'md:left-auto md:-right-[calc(1.5rem+1px)] md:translate-x-1/2'
                        : 'md:-left-[calc(1.5rem+1px)] md:-translate-x-1/2'
                    )}
                    aria-hidden="true"
                  >
                    {step.number}
                  </span>

                  <div
                    className={cn(
                      'rounded-xl border border-border/60 bg-card/30 p-6',
                      isEven ? 'md:text-right' : 'md:text-left'
                    )}
                  >
                    <p className="text-lg font-semibold">{step.title}</p>
                    <p className="text-muted-foreground mt-1 text-sm/relaxed">{step.description}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
