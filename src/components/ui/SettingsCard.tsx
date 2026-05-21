import type { ReactNode } from 'react';

type SettingsCardProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

export const SettingsCard = ({ title, description, children }: SettingsCardProps) => (
  <section className="rounded-2xl border border-app-line bg-app-panel p-5 shadow-card">
    <div className="mb-5">
      <h2 className="text-base font-semibold text-white">{title}</h2>
      {description ? <p className="mt-1 text-sm leading-6 text-app-muted">{description}</p> : null}
    </div>
    {children}
  </section>
);
