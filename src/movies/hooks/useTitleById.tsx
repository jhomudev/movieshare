import { useQuery } from "@tanstack/react-query";
import { getTitleById } from "../services";

interface Props {
  id: string;
}

export const useTitleById = ({ id }: Props) => {
  const { data, isLoading, error, isPending, isError, refetch } = useQuery({
    queryKey: ["title", id],
    queryFn: () => getTitleById({ id }),
    staleTime: 60 * 60 * 1000,
  });

  return {
    title: data,
    isLoading,
    error,
    isError,
    isPending,
    refetch,
  };
};
