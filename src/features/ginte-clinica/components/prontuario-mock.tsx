import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const ENTRIES = [
  {
    date: '15/01/2026',
    description: 'Consulta de rotina · Dra. Fernanda',
  },
  {
    date: '08/12/2025',
    description: 'Exame laboratorial · Hemograma',
  },
  {
    date: '22/11/2025',
    description: 'Retorno · Prescrição atualizada via Memed',
  },
] as const;

const BADGES = ['Histórico completo', 'Memed ativa', 'NFSe emitida'] as const;

export function ProntuarioMock() {
  return (
    <Card
      className="bg-card/80 supports-backdrop-filter:bg-card/60 relative gap-0 overflow-hidden p-0 backdrop-blur-sm"
      data-testid="ginte-clinica-prontuario-mock"
    >
      <CardHeader
        className="from-primary to-primary/85 flex flex-row items-center gap-3 bg-linear-to-r px-4 py-3"
        data-testid="ginte-clinica-prontuario-header"
      >
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
        </div>
        <span className="font-mono text-xs tracking-[0.15em] text-white/90 uppercase">
          Prontuário Eletrônico
        </span>
      </CardHeader>

      <Separator />

      <CardContent className="space-y-5 p-5" data-testid="ginte-clinica-prontuario-content">
        <div>
          <p className="text-sm font-semibold">Maria C. Santos</p>
          <p className="text-muted-foreground font-mono text-[0.6rem] tracking-[0.15em]">
            42 anos · Clínica Geral
          </p>
        </div>

        <Separator />

        <ul className="space-y-4" aria-label="Histórico de atendimentos">
          {ENTRIES.map((entry) => (
            <li key={entry.date} className="flex items-start gap-3">
              <span
                className="bg-primary mt-1.5 size-2 shrink-0 rounded-full"
                aria-hidden="true"
              />
              <div>
                <p className="text-muted-foreground font-mono text-[0.6rem] tracking-[0.15em] uppercase">
                  {entry.date}
                </p>
                <p className="text-foreground/90 text-sm">{entry.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>

      <Separator />

      <CardFooter
        className="flex flex-wrap items-center gap-2 px-5 py-3"
        data-testid="ginte-clinica-prontuario-footer"
      >
        {BADGES.map((badge) => (
          <span
            key={badge}
            className="border-primary/30 bg-primary/10 text-primary inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[0.6rem] tracking-[0.15em] uppercase"
          >
            {badge}
          </span>
        ))}
      </CardFooter>
    </Card>
  );
}
