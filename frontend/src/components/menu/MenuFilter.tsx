import type { MenuCategory } from '../../types';

const CAT_DOTS: Record<string, string> = {
  all:      '#c4b8aa',
  bread:    '#b45309',
  seasonal: '#0d9488',
  gift:     '#7c3aed',
};

const filters: { value: MenuCategory | 'all'; label: string }[] = [
  { value: 'all',      label: '전체' },
  { value: 'bread',    label: '기본 대추빵' },
  { value: 'seasonal', label: '계절 한정' },
  { value: 'gift',     label: '선물세트' },
];

interface MenuFilterProps {
  selected: MenuCategory | 'all';
  onChange: (v: MenuCategory | 'all') => void;
  counts: Record<string, number>;
}

export function MenuFilter({ selected, onChange, counts }: MenuFilterProps) {
  return (
    <div className="jr-card jr-navcard">
      {filters.map(({ value, label }) => (
        <div
          key={value}
          className={`jr-cat${selected === value ? ' jr-cat--active' : ''}`}
          onClick={() => onChange(value)}
        >
          <span className="jr-cat__left">
            <span className="jr-cat__dot" style={{ background: CAT_DOTS[value] }} />
            {label}
          </span>
          <span className="jr-cat__count">{counts[value] ?? 0}</span>
        </div>
      ))}
    </div>
  );
}
