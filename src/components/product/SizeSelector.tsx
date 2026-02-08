import { useState } from 'react';
import type { ProductSize } from '../../types';

interface Props {
  sizes: ProductSize[];
}

export default function SizeSelector({ sizes }: Props) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div>
      <div className="text-sm font-medium text-text-primary mb-2">Размер</div>
      <div className="flex flex-wrap gap-2">
        {sizes.map((s) => (
          <button
            key={s.label}
            disabled={!s.available}
            onClick={() => s.available && setSelected(s.label)}
            className={`min-w-[44px] h-10 px-3 rounded-button text-sm font-medium border transition-all ${
              !s.available
                ? 'bg-gray-100 text-gray-300 border-gray-100 cursor-not-allowed'
                : selected === s.label
                ? 'bg-accent text-white border-accent'
                : 'bg-transparent text-text-primary border-divider cursor-pointer'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
