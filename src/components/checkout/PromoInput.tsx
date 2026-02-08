import { useState } from 'react';

export default function PromoInput() {
  const [value, setValue] = useState('');
  const [applied, setApplied] = useState(false);

  return (
    <div>
      <div className="text-sm font-medium text-text-primary mb-2">Промокод</div>
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Введите промокод"
          className="flex-1 h-10 rounded-button border border-divider px-3 text-sm outline-none font-sans"
        />
        <button
          onClick={() => value && setApplied(true)}
          className={`px-4 h-10 rounded-button text-sm font-medium border-none cursor-pointer ${
            applied
              ? 'bg-green-500 text-white'
              : 'bg-accent text-white'
          }`}
        >
          {applied ? '✓' : 'Применить'}
        </button>
      </div>
    </div>
  );
}
