import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/ui/cn';

type Vital = { label: string; value: string; unit: string; status: 'ok' | 'alerta' };

const VITALS: ReadonlyArray<Vital> = [
  { label: 'PA', value: '128/82', unit: 'mmHg', status: 'ok' },
  { label: 'FC', value: '72', unit: 'bpm', status: 'ok' },
  { label: 'Temp', value: '36,7', unit: '°C', status: 'ok' },
  { label: 'IMC', value: '27,4', unit: 'kg/m²', status: 'alerta' },
];

const HISTORICO: ReadonlyArray<{ date: string; what: string; doctor: string }> = [
  { date: '02/05', what: 'Consulta de retorno · cardiologia', doctor: 'Dr. Vasquez' },
  { date: '14/04', what: 'Hemograma + glicemia em jejum', doctor: 'Lab. integrado' },
  { date: '08/04', what: 'Avaliação inicial', doctor: 'Dr. Vasquez' },
];

const PRESCRICAO: ReadonlyArray<{ name: string; dose: string }> = [
  { name: 'Losartana 50mg', dose: '1 cp 12/12h' },
  { name: 'Sinvastatina 20mg', dose: '1 cp à noite' },
];

const VITAL_TONE: Record<Vital['status'], string> = {
  ok: 'text-primary',
  alerta: 'text-amber-600 dark:text-amber-400',
};

export function PdvMock() {
  return (
    <Card
      className="bg-card/80 supports-backdrop-filter:bg-card/60 relative gap-0 overflow-hidden p-0 backdrop-blur-sm"
      data-testid="ginte-clinica-pdv-mock"
    >
      <CardHeader className="from-primary to-primary/85 flex flex-row items-center gap-3 bg-linear-to-r px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
        </div>
        <span className="font-mono text-xs tracking-[0.15em] text-white/90 uppercase">
          Prontuário · P-1042
        </span>
        <span className="ml-auto font-mono text-[0.65rem] tracking-[0.2em] text-white/70 uppercase">
          em consulta
        </span>
      </CardHeader>

      <Separator />

      <CardContent className="space-y-4 p-5">
        <div className="border-border/60 bg-background/40 flex items-center gap-3 rounded-md border p-3">
          <div className="bg-primary/15 text-primary flex size-12 shrink-0 items-center justify-center rounded-full font-mono text-sm font-bold">
            MR
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-foreground/90 truncate text-sm font-semibold">
              Maria Ribeiro · 52 anos
            </p>
            <p className="text-muted-foreground/70 font-mono text-[0.65rem] tracking-tight">
              CPF 142.***.890-** · Convênio Unimed · Alergia: dipirona
            </p>
          </div>
          <span className="border-primary/30 bg-primary/10 text-primary inline-flex shrink-0 items-center rounded border px-2 py-1 font-mono text-[0.55rem] tracking-[0.15em] uppercase">
            Cardiologia
          </span>
        </div>

        <div>
          <p className="text-muted-foreground/80 font-mono text-[0.55rem] tracking-[0.25em] uppercase">
            Sinais vitais · hoje
          </p>
          <div className="mt-1.5 grid grid-cols-4 gap-2">
            {VITALS.map((v) => (
              <div
                key={v.label}
                className="border-border/60 bg-card/60 rounded-md border px-2 py-1.5 text-center"
              >
                <p className="text-muted-foreground/70 font-mono text-[0.55rem] tracking-[0.15em] uppercase">
                  {v.label}
                </p>
                <p
                  className={cn(
                    VITAL_TONE[v.status],
                    'font-mono text-sm font-semibold tabular-nums'
                  )}
                >
                  {v.value}
                </p>
                <p className="text-muted-foreground/50 font-mono text-[0.5rem] tracking-tight">
                  {v.unit}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-muted-foreground/80 font-mono text-[0.55rem] tracking-[0.25em] uppercase">
            Histórico recente
          </p>
          <ul className="mt-1.5 space-y-1">
            {HISTORICO.map((h) => (
              <li
                key={h.date}
                className="border-border/60 bg-card/40 grid grid-cols-[40px_1fr_auto] items-center gap-2 rounded-md border px-2.5 py-1.5 text-[0.7rem]"
              >
                <span className="text-muted-foreground/70 font-mono tabular-nums">{h.date}</span>
                <span className="text-foreground/90 truncate">{h.what}</span>
                <span className="text-muted-foreground/60 font-mono text-[0.6rem] tracking-tight">
                  {h.doctor}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-primary/30 bg-primary/5 space-y-2 rounded-md border p-3">
          <div className="flex items-center justify-between">
            <p className="text-primary font-mono text-[0.55rem] font-semibold tracking-[0.25em] uppercase">
              Prescrição · Memed
            </p>
            <span className="text-muted-foreground/60 font-mono text-[0.55rem] tracking-tight">
              assinatura digital ICP-BR
            </span>
          </div>
          <ul className="space-y-1">
            {PRESCRICAO.map((p) => (
              <li
                key={p.name}
                className="bg-background/60 flex items-center justify-between rounded px-2 py-1 text-[0.7rem]"
              >
                <span className="text-foreground/90 font-medium">{p.name}</span>
                <span className="text-muted-foreground/70 font-mono text-[0.6rem] tabular-nums">
                  {p.dose}
                </span>
              </li>
            ))}
          </ul>
          <div className="bg-primary text-primary-foreground flex items-center justify-center rounded-md py-2 font-mono text-[0.65rem] tracking-[0.2em] uppercase">
            Emitir receita · Memed
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
