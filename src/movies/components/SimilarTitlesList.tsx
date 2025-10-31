import { ApiParams } from "@/api/types";
import { Movie } from "@/movies/types";
import { useTitles } from "../hooks";
import { MovieCard, MovieCardSkeleton } from "./MovieCard";

interface Props {
  title: Movie;
}

export const SimilarTitlesList = ({ title }: Props) => {
  const params: ApiParams = {
    limit: 5,
  };

  title.genres &&
    title.genres.length > 0 &&
    (params.genre = title.genres[0].id);
  const { data, isLoading } = useTitles(params);

  return (
    <ul className="w-full grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-4">
      {isLoading
        ? Array.from({ length: 5 }).map((_, id) => (
            <MovieCardSkeleton key={id} />
          ))
        : data?.data?.map((title) => (
            <li key={title.id}>
              <MovieCard movie={title} />
            </li>
          ))}
    </ul>
  );
};
