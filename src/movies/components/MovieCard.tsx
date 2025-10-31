import { timeToHoursMinutes } from "@/utils";
import { Image } from "@heroui/image";
import { Link } from "@heroui/link";
import { Skeleton } from "@heroui/skeleton";
import { Movie } from "../types";

interface Props {
  movie: Movie;
}

export const MovieCard = ({ movie }: Props) => {
  return (
    <article className="relative group w-full">
      <Link href={`/movie/${movie.id}`} className="w-full flex flex-col">
        <div className="w-full overflow-visible p-0 flex-1">
          <Image
            alt={movie.title}
            className="w-full aspect-[2/3] h-full"
            radius="lg"
            src={movie.image || "/images/image-poster-default.png"}
            width="100%"
          />
        </div>
        <div className="w-full mt-3">
          <p className="w-full text-center group-hover:text-danger text-foreground line-clamp-2 font-semibold text-balance font-dosis capitalize">
            {movie.title}
          </p>
        </div>
      </Link>
    </article>
  );
};

export const MovieCardSkeleton = () => {
  return <Skeleton className="w-full aspect-[2/3] h-full rounded-lg" />;
};

interface MovieCardDetailsProps extends Props {
  hideDescription?: boolean;
}

export const MovieCardDetails = ({
  movie,
  hideDescription = false,
}: MovieCardDetailsProps) => {
  return (
    <article className="group w-full flex gap-5">
      <div className="w-full max-w-[8rem]">
        <Link href={`/movie/${movie.id}`}>
          <Image
            alt={movie.title}
            className="w-full aspect-[2/3] object-cover"
            radius="lg"
            shadow="sm"
            src={movie.image || "/images/image-poster-default.png"}
            width="100%"
          />
        </Link>
      </div>
      <div className="flex-1 pt-3">
        <Link
          href={`/movie/${movie.id}`}
          className="w-full text-foreground group-hover:text-danger line-clamp-2 text-lg font-semibold text-balance font-dosis capitalize"
        >
          {movie.title}
        </Link>
        <p className="w-full font-dosis flex items-center gap-1">
          <span className="text-warning">{movie.rating || "--"}/10</span>&nbsp;
          <span className="text-foreground-600">
            {movie.runtime
              ? timeToHoursMinutes(movie.runtime.seconds)
              : "--h --m"}
            &nbsp;&nbsp;
            {movie.releaseYear || "--"}
          </span>
        </p>
        {!hideDescription && (
          <p className="text-foreground-600 line-clamp-3 text-pretty">
            {movie.description}
          </p>
        )}
      </div>
    </article>
  );
};

export const MovieCardDetailsSkeleton = () => {
  return (
    <div className="w-full flex gap-5">
      <Skeleton className="max-w-[8rem] w-full aspect-[2/3] object-cover rounded-lg" />
      <div className="flex-1 pt-3 space-y-2">
        <Skeleton className="w-full max-w-xs h-6 mb-4 rounded-lg" />
        <Skeleton className="w-full h-6 rounded-lg" />
        <Skeleton className="w-full h-6 rounded-lg" />
        <Skeleton className="w-full h-6 rounded-lg" />
      </div>
    </div>
  );
};
