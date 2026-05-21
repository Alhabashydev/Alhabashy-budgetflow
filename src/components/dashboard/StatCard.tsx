import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, TrendingUp } from 'lucide-react';

type StatCardProps = {
  label: string;
  value: string;
  hint?: string;
  icon?: ReactNode;
  tone?: 'neutral' | 'success' | 'warning' | 'danger';
};

const toneClass = {
  neutral: 'text-app-muted bg-white/[0.04] border-app-line',
  success: 'text-app-success bg-app-success/10 border-app-success/20',
  warning: 'text-app-warning bg-app-warning/10 border-app-warning/20',
  danger: 'text-app-danger bg-app-danger/10 border-app-danger/20',
};

export const StatCard = ({ label, value, hint, icon, tone = 'neutral' }: StatCardProps) => (
  <motion.section
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="rounded-2xl border border-app-line bg-app-panel p-4 shadow-card"
  >
    <div className="flex items-start justify-between gap-3">
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-app-faint">{label}</p>
        <p className="mt-2 break-words text-2xl font-semibold tracking-tight text-white">{value}</p>
      </div>
      <div className={`rounded-full border p-2 ${toneClass[tone]}`}>{icon ?? (tone === 'danger' ? <TrendingDown size={18} /> : <TrendingUp size={18} />)}</div>
    </div>
    {hint ? <p className="mt-3 text-sm text-app-muted">{hint}</p> : null}
  </motion.section>
);
