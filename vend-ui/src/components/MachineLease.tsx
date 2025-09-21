'use client';
import {useEffect} from 'react';
import {useAcquireMutation, useHeartbeatMutation, useReleaseMutation} from '../services/machineApi';

export default function MachineLease() {
    const [acquire] = useAcquireMutation();
    const [heartbeat] = useHeartbeatMutation();
    const [release] = useReleaseMutation();
    useEffect(() => {
        const ownerId = (() => {
            if (typeof window === 'undefined') return 'srv';
            let v = localStorage.getItem('vm_owner');
            if (!v) {
                v = crypto.randomUUID();
                localStorage.setItem('vm_owner', v);
            }
            return v;
        })();
        let running = true;
        acquire({ownerId}).unwrap().then(() => {
            const t = setInterval(() => {
                if (running) heartbeat({ownerId});
            }, 8000);
            (window as any).__vm_t = t;
        });
        const onUnload = () => {
            release({ownerId});
        };
        window.addEventListener('beforeunload', onUnload);
        return () => {
            running = false;
            const t = (window as any).__vm_t as number | undefined;
            if (t) clearInterval(t);
            window.removeEventListener('beforeunload', onUnload);
            release({ownerId});
        };
    }, [acquire, heartbeat, release]);
    return null;
}
