import type { ReactNode } from 'react';

type ChartCardProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export const ChartCard = ({ title, subtitle, children }: ChartCardProps) => (
  <section className="rounded-2xl border border-app-line bg-app-panel p-5 shadow-card">
    <div className="mb-4">
      <h2 className="text-base font-semibold text-white">{title}</h2>
      {subtitle ? <p className="mt-1 text-sm text-app-muted">{subtitle}</p> : null}
    </div>
    {children}
  </section>
);
