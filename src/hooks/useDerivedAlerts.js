import { useEffect, useState } from 'react';
import { subscribeToDerivedAlerts } from '../services/alertsRealtimeService';

export function useDerivedAlerts() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let didUnsubscribe = false;

    const unsub = subscribeToDerivedAlerts(
      (next) => {
        if (didUnsubscribe) return;
        setAlerts(next);
        setLoading(false);
      },
      (err) => {
        if (didUnsubscribe) return;
        setError(err?.message || 'Failed to load alerts');
        setLoading(false);
      }
    );

    return () => {
      didUnsubscribe = true;
      if (typeof unsub === 'function') unsub();
    };
  }, []);

  return { alerts, loading, error };
}

