'use client';

import { useEffect, useRef } from 'react';
import { ensureLeaseOnce, renewLease, getToken, attachAutoReleaseOnPageHide } from '@/lib/lease';

const RENEW_MS = 5_000; // меньше TTL (2 мин) с запасом

export default function MachineLease() {
    const didInit = useRef(false);
    // Храним id интервала в ref и типизируем кроссплатформенно
    const renewTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
        if (didInit.current) return;
        didInit.current = true;

        const detachAutoRelease = attachAutoReleaseOnPageHide();
        let alive = true;

        (async () => {
            const token = await ensureLeaseOnce();
            if (!token) return;

            renewTimerRef.current = setInterval(async () => {
                if (!alive) return;

                const t = getToken();
                if (!t) {
                    if (renewTimerRef.current) {
                        clearInterval(renewTimerRef.current);
                        renewTimerRef.current = null;
                    }
                    return;
                }

                const ok = await renewLease(t);
                if (!ok && renewTimerRef.current) {
                    clearInterval(renewTimerRef.current);
                    renewTimerRef.current = null;
                }
            }, RENEW_MS);
        })();

        return () => {
            alive = false;
            if (renewTimerRef.current) {
                clearInterval(renewTimerRef.current);
                renewTimerRef.current = null;
            }
            detachAutoRelease();
        };
    }, []);

    return null;
}
