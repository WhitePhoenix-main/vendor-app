'use client';

import { useEffect } from 'react';
import { ensureHubStarted /*, getHub*/ } from '@/lib/hub';
import { API } from '@/lib/lease';

export default function SignalRProvider({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        // Запускаем единое SignalR-подключение; повторные вызовы — no-op.
        ensureHubStarted(`${API}/hub/machine-status`).catch(console.error);

        // Важно: НЕ останавливаем соединение на размонтировании,
        // чтобы не рвать сокет при навигации/StrictMode.
        return () => {
            // Если всё же нужно гасить соединение на unmount — раскомментируй:
            // const hub = getHub();
            // hub?.stop().catch(() => {});
        };
    }, []);

    return <>{children}</>;
}
