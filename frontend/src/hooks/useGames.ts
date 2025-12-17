
import { useState, useEffect, useMemo } from "react";
import { Game } from "../types";
import { calculateSummaryMetrics } from "../utils/format";
import { fetchGames } from "../api/api";

export function useGames() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    (async () => {
      try {
        const data = await fetchGames();
        if (isMounted) {
          setGames(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : "Undefined error");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    })();

    return () => {
      isMounted = false;
    };
  }, []);
  const summary = useMemo(() => {
    return calculateSummaryMetrics(games);
  }, [games]);


  return {
    games,
    summary,
    loading,
    error,
  };
}
