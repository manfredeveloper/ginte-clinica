import { testimonials } from '@/features/ginte-clinica/content/testimonials';

import { TestimonialsCarousel } from './testimonials-carousel';

const half = Math.ceil(testimonials.length / 2);
const rowTop = testimonials.slice(0, half);
const rowBottom = testimonials.slice(half);

export function GinteClinicaTestimonials() {
  return (
    <section
      id="depoimentos"
      className="scroll-mt-24 overflow-hidden py-24"
      data-testid="ginte-clinica-testimonials"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <p className="text-muted-foreground/80 font-mono text-xs tracking-[0.25em] uppercase">
            QUEM USA, RECOMENDA
          </p>
          <h2 className="text-3xl font-semibold tracking-[-0.02em] md:text-4xl">
            Clínicas e consultórios que escolheram o Ginte Clínica
          </h2>
          <p className="text-muted-foreground text-base/relaxed">
            Especialistas que cuidam de paciente sério com plantão honesto e prontuário que não
            some.
          </p>
        </div>
      </div>

      <div className="mt-16 space-y-6 mask-[linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <TestimonialsCarousel items={rowTop} direction="forward" />
        <TestimonialsCarousel items={rowBottom} direction="backward" />
      </div>
    </section>
  );
}
