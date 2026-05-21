import { useLocation } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { Button } from '../ui/Button';
import { navItems } from './navItems';
import { useTranslation } from '../../hooks/useBudgetApp';

type HeaderProps = {
  onQuickAdd: () => void;
};

export const Header = ({ onQuickAdd }: HeaderProps) => {
  const { t } = useTranslation();
  const location = useLocation();
  const item = navItems.find((entry) => entry.path === location.pathname) ?? navItems[0];

  return (
    <header className="sticky top-0 z-30 -mx-4 border-b border-app-line bg-app-bg/86 px-4 py-4 backdrop-blur-xl md:-mx-8 md:px-8">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-app-faint">{t('app.name')}</p>
          <h1 className="mt-1 text-xl font-semibold text-white md:text-2xl">{t(item.labelKey)}</h1>
        </div>
        <Button className="hidden md:inline-flex" variant="primary" onClick={onQuickAdd}>
          <Plus size={18} />
          {t('quickAdd.button')}
        </Button>
      </div>
    </header>
  );
};
