import { Check } from 'lucide-react';

import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const MEDICATIONS = [
  {
    index: 1,
    name: 'Amoxicilina 500mg',
    instructions: '1 cápsula de 8/8h por 7 dias',
  },
  {
    index: 2,
    name: 'Ibuprofeno 600mg',
    instructions: '1 comprimido de 12/12h por 5 dias',
  },
] as const;

export function PrescricaoMock() {
  return (
    <Card
      className="bg-card/80 supports-backdrop-filter:bg-card/60 relative gap-0 overflow-hidden p-0 backdrop-blur-sm"
      data-testid="ginte-clinica-prescricao-mock"
    >
      <CardHeader
        className="from-primary to-primary/85 flex flex-row items-center gap-3 bg-linear-to-r px-4 py-3"
        data-testid="ginte-clinica-prescricao-header"
      >
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
        </div>
        <span className="font-mono text-xs tracking-[0.15em] text-white/90 uppercase">
          Prescrição Digital — Memed
        </span>
      </CardHeader>

      <Separator />

      <CardContent className="space-y-5 p-5" data-testid="ginte-clinica-prescricao-content">
        <div>
          <p className="text-muted-foreground font-mono text-xs tracking-[0.1em]">
            Dra. Fernanda Lima · CRM 12345/SP
          </p>
        </div>

        <Separator />

        <ol className="space-y-4" aria-label="Medicamentos prescritos">
          {MEDICATIONS.map((med) => (
            <li key={med.index} className="flex items-start gap-3">
              <span
                className="border-primary/30 bg-primary/10 text-primary flex size-6 shrink-0 items-center justify-center rounded-full border font-mono text-[0.65rem] font-semibold"
                aria-hidden="true"
              >
                {med.index}
              </span>
              <div>
                <p className="text-foreground text-sm font-semibold">{med.name}</p>
                <p className="text-muted-foreground font-mono text-[0.6rem] tracking-[0.1em]">
                  {med.instructions}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </CardContent>

      <Separator />

      <CardFooter
        className="flex flex-wrap items-center justify-between gap-3 px-5 py-3"
        data-testid="ginte-clinica-prescricao-footer"
      >
        <span className="border-primary/30 bg-primary/10 text-primary inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.15em] uppercase">
          <Check className="size-3" aria-hidden="true" />
          Assinatura digital ativa
        </span>
        <span className="text-muted-foreground/80 font-mono text-[0.6rem] tracking-[0.15em] uppercase">
          Válida nacionalmente
        </span>
      </CardFooter>
    </Card>
  );
}
