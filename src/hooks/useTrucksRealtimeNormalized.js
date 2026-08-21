import { useEffect, useState } from 'react';
import { subscribeToAllTrucksNormalized } from '../services/trucksRealtimeNormalizedService';

export function useTrucksRealtimeNormalized() {
  const [trucks, setTrucks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let didUnsubscribe = false;

    const unsub = subscribeToAllTrucksNormalized(
      (next) => {
        if (didUnsubscribe) return;
        setTrucks(next);
        setLoading(false);
      },
      (err) => {
        if (didUnsubscribe) return;
        setError(err?.message || 'Failed to load trucks');
        setLoading(false);
      }
    );

    return () => {
      didUnsubscribe = true;
      if (typeof unsub === 'function') unsub();
    };
  }, []);

  return { trucks, loading, error };
}

