import Image from 'next/image';

import type { GinteClinicaIntegrationId } from '@/features/ginte-clinica/content/integrations';
import { cn } from '@/lib/ui/cn';

type Props = {
  id: GinteClinicaIntegrationId;
  className?: string;
};

type BrandLogo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  variant: 'wide' | 'square' | 'white-on-transparent';
};

const BRAND_LOGOS: Partial<Record<GinteClinicaIntegrationId, BrandLogo>> = {
  memed: { src: '/integrations/memed.svg', alt: 'Memed', width: 210, height: 30, variant: 'wide' },
  whatsapp: {
    src: '/integrations/whatsapp.png',
    alt: 'WhatsApp',
    width: 256,
    height: 256,
    variant: 'square',
  },
  nfse: {
    src: '/integrations/nfse.png',
    alt: 'NFSe Nacional',
    width: 1920,
    height: 389,
    variant: 'wide',
  },
  'receita-federal': {
    src: '/integrations/receita-federal.svg',
    alt: 'Receita Federal',
    width: 1073,
    height: 920,
    variant: 'wide',
  },
};

export function IntegrationGlyph({ id, className }: Props) {
  const logo = BRAND_LOGOS[id];
  if (logo) {
    if (logo.variant === 'square') {
      return (
        <span
          className={cn('inline-flex size-10 items-center justify-center rounded-lg overflow-hidden', className)}
          aria-hidden
        >
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            className="size-full object-cover"
          />
        </span>
      );
    }

    if (logo.variant === 'white-on-transparent') {
      return (
        <span
          className={cn('inline-flex h-10 w-16 items-center justify-center rounded-md px-2 py-1', className)}
          aria-hidden
        >
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            className="size-auto max-h-full max-w-full object-contain"
          />
        </span>
      );
    }

    // wide
    return (
      <span
        className={cn(
          'inline-flex h-10 w-16 items-center justify-center rounded-md bg-white px-2 py-1',
          className
        )}
        aria-hidden
      >
        <Image
          src={logo.src}
          alt={logo.alt}
          width={logo.width}
          height={logo.height}
          className="size-auto max-h-full max-w-full object-contain"
        />
      </span>
    );
  }

  return <TextGlyph id={id} className={className} />;
}

function TextGlyph({ id, className }: Props) {
  switch (id) {
    case 'nfse':
      return (
        <span className={className} aria-hidden>
          <svg viewBox="0 0 40 40" className="size-9">
            <rect x="6" y="6" width="28" height="28" rx="6" className="fill-foreground/85" />
            <text
              x="20"
              y="25"
              textAnchor="middle"
              fontFamily="ui-monospace, monospace"
              fontWeight="800"
              fontSize="11"
              className="fill-background"
              letterSpacing="-0.05em"
            >
              NFSe
            </text>
          </svg>
        </span>
      );
    case 'receita-federal':
      return (
        <span className={className} aria-hidden>
          <svg viewBox="0 0 40 40" className="size-9">
            <rect x="6" y="6" width="28" height="28" rx="6" fill="oklch(0.45 0.15 30)" />
            <text
              x="20"
              y="25"
              textAnchor="middle"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
              fontWeight="800"
              fontSize="10"
              fill="white"
              letterSpacing="-0.05em"
            >
              XML
            </text>
          </svg>
        </span>
      );
    case 'memed':
    case 'whatsapp':
    case 'nfse':
    case 'receita-federal':
      return null;
  }
}
