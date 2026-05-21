import type { Category } from '../../types';

type CategoryChipProps = {
  category: Category;
  label: string;
  selected?: boolean;
  onClick?: () => void;
};

export const CategoryChip = ({ category, label, selected, onClick }: CategoryChipProps) => (
  <button
    type="button"
    onClick={onClick}
    className={`rounded-full border px-3 py-2 text-sm transition ${selected ? 'border-app-indigo bg-app-indigoSoft text-white' : 'border-app-line bg-white/[0.03] text-app-muted hover:border-white/20 hover:text-white'}`}
  >
    <span className="me-2 inline-block h-2 w-2 rounded-full" style={{ backgroundColor: category.color ?? '#A1A1AA' }} />
    {label}
  </button>
);
