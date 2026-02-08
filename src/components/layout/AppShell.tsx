import { ReactNode, useEffect } from 'react';
import { useTelegram } from '../../hooks/useTelegram';

interface Props {
  children: ReactNode;
}

export default function AppShell({ children }: Props) {
  const { tg } = useTelegram();

  // Keep viewport expanded in Telegram
  useEffect(() => {
    if (tg) {
      tg.expand();
    }
  }, [tg]);

  return (
    <div className="w-full h-[100dvh] relative overflow-hidden bg-bg flex flex-col">
      {children}
    </div>
  );
}
