import { useState, useEffect, useCallback } from "react";

const BASE_URL = "https://swapi.dev/api";

export function useCharacters(page = 1) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCharacters = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${BASE_URL}/people/?page=${page}`);
      if (!res.ok) throw new Error(`Server error: ${res.status}`);
      const json = await res.json();
      setData(json);
    } catch (err) {
      setError(
        err.message ||
          "Failed to connect to the Galactic Archives. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchCharacters();
  }, [fetchCharacters]);

  return { data, loading, error, refetch: fetchCharacters };
}
