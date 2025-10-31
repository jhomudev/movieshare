import { ApiParams } from "../../api/types";
import { useQuery } from "@tanstack/react-query";
import { getMoviesTitles, getTitlesByKeyword } from "../services";

interface Props extends ApiParams {
  keyword?: string;
}

export const useTitles = (params: Props) => {
  const { data, isLoading, error, isPending, isError, refetch } = useQuery({
    queryKey: ["titles", params],
    queryFn: () =>
      params.keyword
        ? getTitlesByKeyword({ keyword: params.keyword })
        : getMoviesTitles(params),
    staleTime: 60 * 60 * 1000,
  });

  return {
    data,
    isLoading,
    error,
    isError,
    isPending,
    refetch,
  };
};
