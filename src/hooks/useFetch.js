import { useEffect, useState } from 'react';

// Runs request(signal) when the component mounts and every time a value
// in deps changes. Gives back data, loading, error and a retry function.
// If request is null, nothing is fetched.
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

    // Cancel the old request if deps change or the component unmounts.
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt]);

  function retry() {
    setAttempt((count) => count + 1);
  }

  return { data, loading, error, retry };
}
