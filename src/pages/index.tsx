import { Type } from "@/api/types";
import { Hero } from "@/components/Hero";
import DefaultLayout from "@/layouts/default";
import { MovieList, TopMoviesList } from "@/movies/components";
import { useTitles } from "@/movies/hooks";
import { Button } from "@heroui/button";
import { Link } from "@heroui/link";

export default function IndexPage() {
  const moviesQuery = useTitles({
    limit: 20,
    sort: "year.incr",
    type: Type.MOVIE,
  });

  const seriesQuery = useTitles({
    limit: 5,
    sort: "year.incr",
    type: Type.TV_SERIES,
  });
  return (
    <DefaultLayout>
      <Hero />
      <div className="container grid grid-cols-1 md:grid-cols-[1fr_22rem] my-10 gap-10">
        {/* <FiltersTop /> */}
        {/* <main className="container">
          <MovieList movies={titles || []} isLoading={isLoading} />
        </main> */}
        <div>
          <main>
            <h2 className="text-2xl font-bold font-dosis uppercase text-danger">
              Películas Online
            </h2>
            <div className="my-5">
              <MovieList
                movies={moviesQuery.data?.data || []}
                isLoading={moviesQuery.isLoading}
              />
              <Button as={Link} href="/peliculas" fullWidth>
                Ver más películas
              </Button>
            </div>
          </main>
          <section className="mt-10">
            <h2 className="text-2xl font-bold font-dosis uppercase text-danger">
              Series Online
            </h2>
            <div className="my-5">
              <MovieList
                numberItemsSkeleton={5}
                movies={seriesQuery.data?.data || []}
                isLoading={seriesQuery.isLoading}
              />
              <Button as={Link} href="/series" fullWidth>
                Ver más series
              </Button>
            </div>
          </section>
        </div>
        <aside>
          <h2 className="text-xl font-bold font-dosis uppercase text-foreground-500">
            Películas destacadas
          </h2>
          <div className="my-5">
            <TopMoviesList />
          </div>
        </aside>
      </div>
    </DefaultLayout>
  );
}
