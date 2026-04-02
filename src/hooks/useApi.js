import { useState, useEffect, useCallback } from 'react';

/**
 * Generic data-fetching hook.
 * @param {Function} fetcher  - async function that returns data
 * @param {Array}    deps     - dependency array (re-fetches when changed)
 * @param {*}        fallback - value to use while loading or on error
 */
export function useApi(fetcher, deps = [], fallback = null) {
  const [data,    setData]    = useState(fallback);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  const run = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetcher();
      // Unwrap common API envelope shapes
      const unwrapped = result?.data ?? result;
      setData(unwrapped ?? fallback);
    } catch (err) {
      setError(err.message || 'Request failed');
      setData(fallback);
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => { run(); }, [run]);

  return { data, loading, error, refetch: run };
}
