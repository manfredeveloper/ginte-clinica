import { GinteClinicaFooter, GinteClinicaHeader } from '@/features/ginte-clinica';

export default function GinteClinicaLandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <GinteClinicaHeader />
      <main className="flex-1">{children}</main>
      <GinteClinicaFooter />
    </div>
  );
}
