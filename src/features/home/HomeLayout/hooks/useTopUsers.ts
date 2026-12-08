import { useEffect, useState } from 'react';
import { getTopUsers } from '@/api/requests/info';
import { useInfoStore } from '@/store/info/store';
import { parseAxiosError } from '@/api/parseAxiosError';
import { getErrorMessage } from '@/api/getErrorMessage';

export const useTopUsers = () => {
  const setTopUsers = useInfoStore((state) => state.setTopUsers);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);

  useEffect(() => {
    async function fetchTopUsers() {
      try {
        setIsLoading(true);
        setError(undefined);
        const response = await getTopUsers();
        if (response) {
          setTopUsers(response.data);
        }
      } catch (e) {
        const { message, error: errField } = parseAxiosError(e);
        setError(
          getErrorMessage(message) ?? getErrorMessage(errField) ?? 'Failed to load top users.',
        );
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    }
    fetchTopUsers();
  }, [setTopUsers]);

  return { isLoading, error };
};
