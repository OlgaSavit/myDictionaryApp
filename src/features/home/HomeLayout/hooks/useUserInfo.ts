import { getUserInfo } from '@/api/requests/user';
import { useUserStore } from '@/store/user/store';
import { useEffect, useState } from 'react';
import { parseAxiosError } from '@/api/parseAxiosError';
import { getErrorMessage } from '@/api/getErrorMessage';

export const useUserInfo = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);
  const setUserInfo = useUserStore((state) => state.setUser);

  useEffect(() => {
    async function fetchUserInfoData() {
      try {
        setIsLoading(true);
        setError(undefined);
        const response = await getUserInfo();
        if (response) {
          setUserInfo(response.data);
        }
      } catch (e) {
        const { message, error: errField } = parseAxiosError(e);
        setError(
          getErrorMessage(message) ?? getErrorMessage(errField) ?? 'Failed to load user info.',
        );
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    }
    fetchUserInfoData();
  }, [setUserInfo]);

  return { isLoading, error };
};
