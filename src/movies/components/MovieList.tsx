import { useNavigate } from "react-router-dom";
import { Movie } from "../types";
import { MovieCard, MovieCardSkeleton } from "./MovieCard";
import { Pagination } from "@heroui/pagination";
interface Props {
  style?: "grid" | "list";
  movies: Movie[];
  isLoading?: boolean;
  numberItemsSkeleton?: number;
  showPagination?: boolean;
  paginationConfig?: {
    page?: number;
    total?: number;
  };
}
export const MovieList = ({
  movies,
  isLoading,
  numberItemsSkeleton = 10,
  showPagination = false,
  paginationConfig,
}: Props) => {
  const navigate = useNavigate();
  console.log({ paginationConfig });
  return (
    <div className="my-5">
      <div className="w-full grid grid-cols-2 md:grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3 md:gap-10">
        {isLoading
          ? Array.from({ length: numberItemsSkeleton }).map((_, id) => (
              <MovieCardSkeleton key={id} />
            ))
          : movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
      </div>
      {showPagination && (
        <div className="grid place-items-center mt-10">
          <Pagination
            onChange={(page) => {
              navigate({
                search: `?page=${page}`,
              });
            }}
            page={paginationConfig?.page || 1}
            total={paginationConfig?.total || 40}
            showControls
          />
        </div>
      )}
    </div>
  );
};
