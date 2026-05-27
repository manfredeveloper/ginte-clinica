import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/ui/cn';

type Appointment = {
  id: string;
  patient: string;
  type: 'consulta' | 'retorno' | 'exame' | 'bloqueio';
  professional: 'A' | 'B';
};

type DaySlot = {
  hour: string;
  monday: Appointment | null;
  tuesday: Appointment | null;
  wednesday: Appointment | null;
  thursday: Appointment | null;
  friday: Appointment | null;
};

const DAYS = ['SEG 25', 'TER 26', 'QUA 27', 'QUI 28', 'SEX 29'] as const;

const SCHEDULE: ReadonlyArray<DaySlot> = [
  {
    hour: '08:00',
    monday: { id: '1', patient: 'M. Ribeiro', type: 'consulta', professional: 'A' },
    tuesday: null,
    wednesday: { id: '2', patient: 'A. Silva', type: 'retorno', professional: 'A' },
    thursday: { id: '3', patient: 'J. Costa', type: 'consulta', professional: 'B' },
    friday: null,
  },
  {
    hour: '09:00',
    monday: { id: '4', patient: 'L. Pereira', type: 'consulta', professional: 'B' },
    tuesday: { id: '5', patient: 'R. Lima', type: 'exame', professional: 'A' },
    wednesday: null,
    thursday: { id: '6', patient: 'S. Almeida', type: 'consulta', professional: 'A' },
    friday: { id: '7', patient: 'P. Reis', type: 'retorno', professional: 'B' },
  },
  {
    hour: '10:00',
    monday: { id: '8', patient: 'F. Mendes', type: 'consulta', professional: 'A' },
    tuesday: { id: '9', patient: '—', type: 'bloqueio', professional: 'A' },
    wednesday: { id: '10', patient: 'B. Souza', type: 'consulta', professional: 'B' },
    thursday: null,
    friday: { id: '11', patient: 'T. Castro', type: 'exame', professional: 'A' },
  },
  {
    hour: '11:00',
    monday: null,
    tuesday: { id: '12', patient: 'D. Vieira', type: 'retorno', professional: 'B' },
    wednesday: { id: '13', patient: 'C. Nunes', type: 'consulta', professional: 'A' },
    thursday: { id: '14', patient: 'V. Cruz', type: 'consulta', professional: 'B' },
    friday: null,
  },
];

const TYPE_CLASSES: Record<Appointment['type'], string> = {
  consulta: 'border-primary/30 bg-primary/10 text-primary',
  retorno: 'border-foreground/20 bg-foreground/10 text-foreground/80',
  exame: 'border-amber-500/30 bg-amber-500/15 text-amber-700 dark:text-amber-300',
  bloqueio: 'border-border/60 bg-muted/40 text-muted-foreground/50 line-through',
};

const PROFESSIONAL_DOT: Record<Appointment['professional'], string> = {
  A: 'bg-primary',
  B: 'bg-foreground/70',
};

export function DeliveryBoardMock() {
  return (
    <Card
      className="bg-card/80 supports-backdrop-filter:bg-card/60 gap-0 overflow-hidden p-0 backdrop-blur-sm"
      data-testid="ginte-clinica-delivery-mock"
    >
      <CardHeader className="from-primary to-primary/85 flex flex-row items-center gap-3 bg-linear-to-r px-4 py-3">
        <div className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
          <span className="size-2.5 rounded-full bg-white/30" />
        </div>
        <span className="font-mono text-xs tracking-[0.15em] text-white/90 uppercase">
          Agenda médica · semana
        </span>
        <span className="ml-auto font-mono text-[0.65rem] tracking-[0.2em] text-white/70 uppercase">
          maio · 2026
        </span>
      </CardHeader>

      <Separator />

      <CardContent className="space-y-3 p-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 font-mono text-[0.55rem] tracking-tight">
            <span className="bg-primary size-2 rounded-full" />
            <span className="text-muted-foreground/80">Dra. Yara · cardio</span>
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[0.55rem] tracking-tight">
            <span className="bg-foreground/70 size-2 rounded-full" />
            <span className="text-muted-foreground/80">Dr. Bruno · clínica</span>
          </span>
          <span className="border-amber-500/30 bg-amber-500/15 ml-auto inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[0.5rem] tracking-[0.15em] text-amber-700 dark:text-amber-300 uppercase">
            exame
          </span>
        </div>

        <div className="border-border/60 overflow-hidden rounded-md border">
          <div className="bg-muted/40 grid grid-cols-[44px_repeat(5,_1fr)] gap-px font-mono text-[0.55rem] tracking-[0.15em] uppercase">
            <span className="px-1.5 py-1.5 text-muted-foreground/70">h</span>
            {DAYS.map((d) => (
              <span key={d} className="px-1.5 py-1.5 text-center text-muted-foreground/70">
                {d}
              </span>
            ))}
          </div>

          {SCHEDULE.map((row) => (
            <div
              key={row.hour}
              className="border-border/40 grid grid-cols-[44px_repeat(5,_1fr)] gap-px border-t"
            >
              <span className="bg-muted/20 flex items-center justify-center font-mono text-[0.6rem] text-muted-foreground/70 tabular-nums">
                {row.hour}
              </span>
              {[row.monday, row.tuesday, row.wednesday, row.thursday, row.friday].map((appt, idx) =>
                appt ? (
                  <div
                    key={idx}
                    className={cn(
                      TYPE_CLASSES[appt.type],
                      'flex items-center gap-1 border-l px-1.5 py-1 text-[0.6rem]'
                    )}
                  >
                    <span className={cn(PROFESSIONAL_DOT[appt.professional], 'size-1.5 rounded-full')} />
                    <span className="truncate">{appt.patient}</span>
                  </div>
                ) : (
                  <div key={idx} className="bg-card/40 px-1.5 py-1" />
                )
              )}
            </div>
          ))}
        </div>

        <div className="border-border/60 bg-background/40 flex items-center justify-between rounded-md border p-2.5">
          <div>
            <p className="text-muted-foreground/80 font-mono text-[0.55rem] tracking-[0.25em] uppercase">
              Ocupação da semana
            </p>
            <p className="text-foreground text-sm font-semibold tabular-nums">38/45 horários</p>
          </div>
          <p className="text-primary font-mono text-sm font-semibold tabular-nums">84%</p>
        </div>
      </CardContent>
    </Card>
  );
}
