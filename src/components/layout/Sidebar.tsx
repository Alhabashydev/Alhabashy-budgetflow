import { NavLink } from 'react-router-dom';
import { WalletCards } from 'lucide-react';
import { navItems } from './navItems';
import { useTranslation } from '../../hooks/useBudgetApp';

export const Sidebar = () => {
  const { t } = useTranslation();

  return (
    <aside className="fixed inset-y-0 hidden w-72 border-e border-app-line bg-app-bg/95 px-4 py-5 backdrop-blur-xl md:block">
      <div className="flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-app-line bg-white/[0.04] text-app-indigo">
          <WalletCards size={21} />
        </div>
        <div>
          <h1 className="text-base font-semibold text-white">{t('app.name')}</h1>
          <p className="text-xs text-app-muted">{t('app.tagline')}</p>
        </div>
      </div>

      <nav className="mt-8 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  isActive ? 'bg-white/[0.07] text-white' : 'text-app-muted hover:bg-white/[0.04] hover:text-white'
                }`
              }
            >
              <Icon size={18} />
              {t(item.labelKey)}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};
