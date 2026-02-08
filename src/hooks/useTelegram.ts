import { useEffect, useMemo } from 'react';

export function useTelegram() {
  const tg = useMemo(() => window.Telegram?.WebApp, []);
  const user = useMemo(() => tg?.initDataUnsafe?.user, [tg]);
  const isTelegram = !!tg?.initData;

  useEffect(() => {
    if (tg) {
      tg.ready();
      tg.expand();
      tg.setHeaderColor('#F6F6F7');
      tg.setBackgroundColor('#F6F6F7');
    }
  }, [tg]);

  return {
    tg,
    user,
    isTelegram,
    firstName: user?.first_name ?? '',
    lastName: user?.last_name ?? '',
    username: user?.username ?? '',
    photoUrl: user?.photo_url ?? '',
  };
}
