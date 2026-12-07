import { useEffect, useState } from 'react';

export function useFetch(request, deps) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(request !== null);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (request === null) return;

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    request(controller.signal)
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [...deps, attempt]);

  function retry() {
    setAttempt((count) => count + 1);
  }

  return { data, loading, error, retry };
}
