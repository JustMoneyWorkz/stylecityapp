import TopBar from '../layout/TopBar';

interface Props {
  onBack: () => void;
}

export default function AddressPage({ onBack }: Props) {
  return (
    <div className="flex flex-col h-full bg-bg">
      <TopBar title="Адрес доставки" onBack={onBack} />
      <div className="flex-1 overflow-y-auto scrollbar-hide px-4 py-4 space-y-4">
        <div>
          <div className="text-sm font-medium text-text-primary mb-2">Ваш адрес</div>
          <input
            type="text"
            placeholder="Город, улица, дом, кв."
            className="w-full h-11 rounded-button border border-divider px-3 text-sm outline-none font-sans"
          />
        </div>
        {/* Map placeholder */}
        <div className="w-full aspect-[4/3] rounded-card bg-gray-100 flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            className="w-12 h-12 text-text-secondary opacity-40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
        </div>
      </div>
    </div>
  );
}
