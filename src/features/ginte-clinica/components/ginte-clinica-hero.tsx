import Link from 'next/link';

import { OrbitField } from '@/components/shared/orbit-field';
import { Button } from '@/components/ui/button';
import { ginteClinicaConfig } from '@/config/ginte-clinica';

import { ProntuarioMock } from './prontuario-mock';

export function GinteClinicaHero() {
  return (
    <section className="relative isolate overflow-hidden pt-12 pb-24 md:pt-20 md:pb-32">
      <OrbitField variant="hero" />
      <div className="relative container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-8">
            <p
              className="text-muted-foreground animate-fade-in-up font-mono text-xs tracking-[0.25em] uppercase"
              style={{ '--stagger': 0 } as React.CSSProperties}
            >
              GINTE CLÍNICA · GESTÃO MULTI-ESPECIALIDADE
            </p>
            <h1
              className="animate-fade-in-up text-4xl font-semibold tracking-[-0.02em] md:text-6xl lg:text-7xl"
              style={{ '--stagger': 1 } as React.CSSProperties}
            >
              Atendimento que
              <br />
              <span className="text-primary">não dorme.</span>
            </h1>
            <p
              className="text-muted-foreground animate-fade-in-up max-w-xl text-lg md:text-xl"
              style={{ '--stagger': 2 } as React.CSSProperties}
            >
              Sistema para clínicas médicas, odontológicas, veterinárias e consultórios.
              Agendamento, prontuário eletrônico, prescrição digital pela Memed, odontograma,
              financeiro e fiscal — gestão de plantão 24 horas.
            </p>
            <div
              className="animate-fade-in-up flex flex-wrap gap-3"
              style={{ '--stagger': 3 } as React.CSSProperties}
            >
              <Button asChild size="lg">
                <Link
                  href={ginteClinicaConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="ginte-clinica-hero-cta-whatsapp"
                >
                  Falar com especialista
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#modulos" data-testid="ginte-clinica-hero-cta-modulos">
                  Ver módulos
                </Link>
              </Button>
            </div>
            <p
              className="text-muted-foreground/80 animate-fade-in-up font-mono text-xs tracking-[0.2em] uppercase"
              style={{ '--stagger': 4 } as React.CSSProperties}
            >
              Implantação assistida · suporte em português · do prontuário ao financeiro
            </p>
          </div>
          <div className="animate-fade-in-up" style={{ '--stagger': 5 } as React.CSSProperties}>
            <ProntuarioMock />
          </div>
        </div>
      </div>
    </section>
  );
}
