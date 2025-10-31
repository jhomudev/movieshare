import { useQuery } from "@tanstack/react-query";
import { getGenres } from "../services";

export const useGenres = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["genres"],
    queryFn: () => getGenres(),
    staleTime: 60 * 60 * 60 * 1000,
  });

  return {
    genres: data,
    isLoading,
    error,
  };
};
