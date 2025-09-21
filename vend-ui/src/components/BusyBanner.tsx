'use client';
import {useEffect, useState} from 'react';
import * as signalR from '@microsoft/signalr';

export default function BusyBanner() {
    const [busy, setBusy] = useState(false);
    useEffect(() => {
        const hub = new signalR.HubConnectionBuilder().withUrl((process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:5000') + '/hub/machine-status').withAutomaticReconnect().build();
        hub.on('machineStatus', (m: { busy: boolean }) => setBusy(m.busy));
        hub.start();
        return () => {
            hub.stop();
        };
    }, []);
    if (!busy) return null;
    return <div className="alert">Извините, в данный момент автомат занят</div>;
}
