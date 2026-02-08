import { useState } from 'react';

const methods = [
  { id: 'sbp', label: 'СБП', icon: '💳' },
  { id: 'sber', label: 'Сбер', icon: '🟢' },
  { id: 'tbank', label: 'Т-Банк', icon: '🟡' },
  { id: 'card', label: 'Карта', icon: '💳' },
  { id: 'cash', label: 'Наличные', icon: '💵' },
];

export default function PaymentSelector() {
  const [selected, setSelected] = useState('sbp');

  return (
    <div>
      <div className="text-sm font-medium text-text-primary mb-2">Способ оплаты</div>
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {methods.map((m) => (
          <button
            key={m.id}
            onClick={() => setSelected(m.id)}
            className={`flex-shrink-0 flex flex-col items-center gap-1 px-4 py-3 rounded-card border-2 transition-colors min-w-[72px] bg-white cursor-pointer ${
              selected === m.id
                ? 'border-accent'
                : 'border-divider'
            }`}
          >
            <span className="text-lg">{m.icon}</span>
            <span className="text-xs font-medium text-text-primary">{m.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
