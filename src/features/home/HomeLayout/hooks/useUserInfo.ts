
import { getUserInfo } from "@/api/requests/user";
import { useUserStore } from "@/store/user/store";
import { useEffect, useState } from "react";


export const useUserInfo = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const setUserInfo = useUserStore((state) => state.setUser);
  useEffect(() => {
    fetchUserInfoData();
  }, []);
  async function fetchUserInfoData(){
    try {
      setIsLoading(true);
      const response = await getUserInfo();
      if(response ){
        setUserInfo(response.data);
      }
    }catch (e) {
      
    }finally {
      setIsLoading(false);
    }
  }

  return {  isLoading };
};