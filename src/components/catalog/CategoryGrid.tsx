import { categories } from '../../data/categories';
import HeroCard from './HeroCard';
import CategoryCard from './CategoryCard';

interface Props {
  onCategorySelect: (categoryId: string) => void;
}

export default function CategoryGrid({ onCategorySelect }: Props) {
  const hero = categories[0];
  const rest = categories.slice(1);

  // Group remaining in pairs
  const rows: (typeof rest)[] = [];
  for (let i = 0; i < rest.length; i += 2) {
    rows.push(rest.slice(i, i + 2));
  }

  return (
    <div className="flex flex-col gap-3 p-4">
      <HeroCard category={hero} onClick={() => onCategorySelect(hero.categoryId)} />

      {rows.map((row, idx) => (
        <div key={idx} className="flex gap-3">
          {row.map((cat) => (
            <CategoryCard
              key={cat.categoryId}
              category={cat}
              onClick={() => onCategorySelect(cat.categoryId)}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
