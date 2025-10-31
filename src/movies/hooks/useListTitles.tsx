import { useQuery } from "@tanstack/react-query";
import { ApiParams, List } from "../../api/types";
import { getMoviesTitles } from "../services";

interface Props extends ApiParams {
  list: List;
}

export const useListTitles = (params: Props) => {
  const { data, isLoading, error, isPending, isError, refetch } = useQuery({
    queryKey: ["titles", params],
    queryFn: () =>
      getMoviesTitles({
        list: params.list,
        page: params.page,
        limit: params.limit,
        sort: params.sort,
      }),
    staleTime: 60 * 60 * 1000,
  });

  return {
    titles: data?.data,
    isLoading,
    error,
    isError,
    isPending,
    refetch,
  };
};
