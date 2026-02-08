import TopBar from '../layout/TopBar';
import EmptyState from '../ui/EmptyState';

interface Props {
  onBack: () => void;
}

export default function OrdersPage({ onBack }: Props) {
  return (
    <div className="flex flex-col h-full bg-bg">
      <TopBar title="Мои заказы" onBack={onBack} />
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <EmptyState
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-12 h-12">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
          }
          title="У вас пока нет заказов"
          subtitle="Ваши заказы появятся здесь"
        />
      </div>
    </div>
  );
}
