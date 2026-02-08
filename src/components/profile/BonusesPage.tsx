import TopBar from '../layout/TopBar';

interface Props {
  onBack: () => void;
}

const promos = [
  { title: 'Скидка 15% на куртки', desc: 'Действует до 28 февраля 2026', code: 'KURTKI15' },
  { title: 'Бесплатная доставка', desc: 'При заказе от 5 000\u20BD', code: 'FREE' },
  { title: '500\u20BD на первый заказ', desc: 'Для новых клиентов', code: 'NEW500' },
];

export default function BonusesPage({ onBack }: Props) {
  return (
    <div className="flex flex-col h-full bg-bg">
      <TopBar title="Скидки и бонусы" onBack={onBack} />
      <div className="flex-1 overflow-y-auto scrollbar-hide px-4 py-4 space-y-4">
        {/* Bonus card */}
        <div className="bg-gradient-to-br from-accent to-gray-700 rounded-card p-5 text-white">
          <div className="text-sm opacity-80">Бонусный баланс</div>
          <div className="text-3xl font-bold mt-1">1 250 &#8381;</div>
          <div className="text-xs opacity-60 mt-2">1 бонус = 1 рубль при оплате</div>
        </div>

        {/* Promos */}
        {promos.map((p) => (
          <div key={p.code} className="bg-card rounded-card p-4 shadow-card">
            <div className="text-sm font-semibold text-text-primary">{p.title}</div>
            <div className="text-xs text-text-secondary mt-1">{p.desc}</div>
            <div className="mt-2 inline-block bg-gray-100 rounded-lg px-3 py-1 text-xs font-mono font-semibold text-accent">
              {p.code}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
