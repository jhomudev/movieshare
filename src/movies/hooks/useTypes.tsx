import { useQuery } from "@tanstack/react-query";
import { getTypes } from "../services";

export const useTypes = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["types"],
    queryFn: () => getTypes(),
    staleTime: 60 * 60 * 60 * 1000,
  });

  return {
    types: data,
    isLoading,
    error,
  };
};
