import { useEffect, useState } from "react";
import { getTopUsers } from "@/api/requests/info";
import { useInfoStore } from "@/store/info/store";

export const useTopUsers = () => {
  const setTopUsers = useInfoStore((state) => state.setTopUsers);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  useEffect(() => {
    fetchTopUsers();
  }, []);
  async function fetchTopUsers() {
   try {
     setIsLoading(true);
      const response = await getTopUsers();
      if(response){
        setTopUsers(response.data);
      }
   } catch (e) {
     console.log(e);

   }finally {
     setIsLoading(false);
   }
  }
  return {  isLoading };

};