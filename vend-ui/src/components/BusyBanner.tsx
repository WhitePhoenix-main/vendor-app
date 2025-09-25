'use client';

import { useEffect, useRef, useState } from 'react';
import {
    API,
    getOwnerFlag,
    onOwnerChange,
    onClaimingChange,
    isClaiming,
    onReadyChange,
    isReady,
} from '@/lib/lease';
import { ensureHubStarted } from '@/lib/hub';

export default function BusyBanner() {
    const [busy, setBusy] = useState<boolean | null>(null);
    const [owner, setOwner] = useState<boolean>(getOwnerFlag());
    const [claiming, setClaiming] = useState<boolean>(isClaiming());
    const [ready, setReady] = useState<boolean>(isReady());

    // "липкая" видимость (защита от мерцания)
    const [visible, setVisible] = useState(false);
    const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    // подписки на локальные флаги
    useEffect(() => {
        const offOwner = onOwnerChange(setOwner);
        const offClaim = onClaimingChange(setClaiming);
        const offReady = onReadyChange(setReady);
        return () => {
            offOwner();
            offClaim();
            offReady();
        };
    }, []);

    // первичный статус + SignalR
    useEffect(() => {
        let disposed = false;
        let offMachineStatus: (() => void) | null = null;
        const controller = new AbortController();

        const refreshHttp = async () => {
            try {
                const r = await fetch(`${API}/api/machine/lease/status`, {
                    cache: 'no-store',
                    signal: controller.signal,
                });
                if (!disposed && r.ok) {
                    const j = await r.json();
                    setBusy(Boolean(j.busy));
                }
            } catch {
                /* ignore */
            }
        };

        (async () => {
            // 1) Снимок по HTTP — не пропускаем текущее busy:true
            await refreshHttp();

            // 2) Подключаемся к хабу и слушаем изменения
            const hub = await ensureHubStarted(`${API}/hub/machine-status`);
            const onMsg = (p: { busy: boolean }) => {
                if (!disposed) setBusy(Boolean(p.busy));
            };
            hub.on('machineStatus', onMsg);
            offMachineStatus = () => hub.off('machineStatus', onMsg);

            // 3) После реконнекта пересинхронизируемся HTTP-запросом
            hub.onreconnected(() => {
                void refreshHttp();
            });
        })();

        return () => {
            disposed = true;
            controller.abort();
            if (hideTimer.current) {
                clearTimeout(hideTimer.current);
                hideTimer.current = null;
            }
            offMachineStatus?.(); // реально снимаем подписку
        };
    }, []);

    // липкость: держим баннер ещё 1s после busy:false
    useEffect(() => {
        if (busy === null) return;
        if (busy) {
            if (hideTimer.current) clearTimeout(hideTimer.current);
            setVisible(true);
        } else {
            if (hideTimer.current) clearTimeout(hideTimer.current);
            hideTimer.current = setTimeout(() => setVisible(false), 1000);
        }
    }, [busy]);

    // показываем только если: клиент готов, занято (или в "липком" окне), мы не владелец и не захватываем
    const show = ready && visible && !owner && !claiming;
    if (!show) return null;

    return (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-red-600 text-white px-4 py-2 rounded-lg shadow">
            Аппарат занят: попробуйте позже.
        </div>
    );
}
