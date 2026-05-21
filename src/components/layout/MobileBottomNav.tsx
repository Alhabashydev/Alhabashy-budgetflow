import { NavLink } from 'react-router-dom';
import { navItems } from './navItems';
import { useTranslation } from '../../hooks/useBudgetApp';

export const MobileBottomNav = () => {
  const { t } = useTranslation();
  const mobileItems = navItems.filter((item) => item.path !== '/add');

  return (
    <nav className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-5 rounded-[20px] border border-app-line bg-app-panel/95 p-2 shadow-soft backdrop-blur-xl md:hidden">
      {mobileItems.map((item) => {
        const Icon = item.icon;
        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center gap-1 rounded-2xl px-1 py-2.5 text-[10px] font-medium transition active:scale-[0.98] ${
                isActive ? 'bg-white/[0.075] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset]' : 'text-app-faint hover:text-white'
              }`
            }
          >
            <Icon size={18} />
            <span className="max-w-full truncate">{t(item.labelKey)}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};
