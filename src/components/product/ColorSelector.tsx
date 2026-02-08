import type { ColorVariant } from '../../types';

interface Props {
  colors: ColorVariant[];
  onSelect: (productId: number) => void;
}

export default function ColorSelector({ colors, onSelect }: Props) {
  return (
    <div>
      <div className="text-sm font-medium text-text-primary mb-2">Цвет</div>
      <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-1">
        {colors.map((c) => (
          <button
            key={c.productId}
            onClick={() => onSelect(c.productId)}
            className={`flex flex-col items-center gap-1 flex-shrink-0 bg-transparent border-none cursor-pointer p-0 ${
              c.active ? 'opacity-100' : 'opacity-60'
            }`}
          >
            <div
              className={`w-14 h-14 rounded-xl overflow-hidden border-2 transition-colors ${
                c.active ? 'border-accent' : 'border-transparent'
              }`}
            >
              <img
                src={c.image}
                alt={c.name}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-[10px] text-text-secondary truncate max-w-[56px]">
              {c.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
