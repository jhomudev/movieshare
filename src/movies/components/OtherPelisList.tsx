import { List, Type } from "@/api/types";
import { Movie } from "@/movies/types";
import { useTitles } from "../hooks";
import { MovieCardDetails, MovieCardDetailsSkeleton } from "./MovieCard";

interface Props {
  title: Movie;
}

export const OtherPelisList = ({ title }: Props) => {
  const { data, isLoading } = useTitles({
    limit: 7,
    list: List.MOST_POP_MOVIES,
    type: Type.MOVIE,
  });
  console.log({ title });

  return (
    <ul className="w-full flex flex-col gap-5">
      {isLoading
        ? Array.from({ length: 7 }).map((_, id) => (
            <MovieCardDetailsSkeleton key={id} />
          ))
        : data?.data?.map((title) => (
            <li key={title.id}>
              <MovieCardDetails movie={title} />
            </li>
          ))}
    </ul>
  );
};
