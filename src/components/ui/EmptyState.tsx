import { ReactNode } from 'react';

interface Props {
  icon: ReactNode;
  title: string;
  subtitle?: string;
}

export default function EmptyState({ icon, title, subtitle }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-5">
      <div className="text-old-price opacity-50 w-12 h-12">{icon}</div>
      <div className="text-[15px] text-text-secondary mt-3">{title}</div>
      {subtitle && (
        <div className="text-[13px] text-text-secondary/70 mt-1">{subtitle}</div>
      )}
    </div>
  );
}
