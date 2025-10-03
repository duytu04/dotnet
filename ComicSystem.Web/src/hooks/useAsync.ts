import { useCallback, useEffect, useState } from 'react';

type AsyncState<T> = {
  data: T | undefined;
  loading: boolean;
  error: string | null;
  execute: () => Promise<void>;
};

export function useAsync<T>(asyncFunction: () => Promise<T>, immediate = true, initialData?: T): AsyncState<T> {
  const [data, setData] = useState<T | undefined>(initialData);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const execute = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await asyncFunction();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [asyncFunction]);

  useEffect(() => {
    if (immediate) {
      void execute();
    }
  }, [execute, immediate]);

  return { data, loading, error, execute };
}
