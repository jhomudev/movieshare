import { List, Type } from "@/api/types";
import { MovieCardDetails, MovieCardDetailsSkeleton } from "./MovieCard";
import { useListTitles } from "../hooks";

export const TopMoviesList = () => {
  const { titles, isLoading } = useListTitles({
    limit: 5,
    list: List.TOP_RATED_250,
    type: Type.MOVIE,
  });

  return (
    <ul className="w-full flex flex-col gap-5">
      {isLoading
        ? Array.from({ length: 5 }).map((_, id) => (
            <MovieCardDetailsSkeleton key={id} />
          ))
        : titles?.map((title) => (
            <li key={title.id}>
              <MovieCardDetails movie={title} hideDescription />
            </li>
          ))}
    </ul>
  );
};
