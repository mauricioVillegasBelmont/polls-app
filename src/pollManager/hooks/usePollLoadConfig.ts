import { useState } from "react";

// Custom hook to load poll configuration
export const usePollLoadConfig = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadConfig = async (configUrl: string = './config.json') => {
    try {

      const response = await fetch(configUrl);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (err) {
      setError(err instanceof Error ? err.message : `An error occurred while fetching config: ${configUrl}`);
    } finally {
      // console.log('puto')
      setLoading(false);
    }
  };

  return { loadConfig, loading, error };
};
