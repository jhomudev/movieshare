import { useParams, useSearchParams } from "react-router-dom";
import DefaultLayout from "@/layouts/default";
import { useTitles } from "@/movies/hooks";
import { Type } from "@/api/types";
import { MovieList } from "@/movies/components";
import { TopMoviesList } from "@/movies/components/TopMoviesList";

export const CategoryPage = () => {
  const { id } = useParams<{ id: Type }>();
  const [searchParams] = useSearchParams();
  const page = Number(searchParams.get("page")) || 1;

  const { data, isLoading } = useTitles({
    type: id,
    limit: 20,
    page,
  });
  return (
    <DefaultLayout>
      <div className="container flex flex-col md:grid  md:grid-cols-[1fr_22rem] gap-10 mt-10">
        <section className="col-start-1 row-start-1 col-span-1">
          <hgroup className="space-y-5">
            <h1 className="text-xl font-bold">Categoria {id}</h1>
            <p className="text-pretty text-foreground-700">
              En <span>Movieshare</span> encontras las mejores películas. Lorem
              ipsum dolor sit amet consectetur adipisicing elit. Reiciendis
              nihil illum perspiciatis, accusantium nulla repellat porro iure
              unde consectetur, numquam beatae nam fugiat et corrupti eos
              quisquam laudantium mollitia distinctio?
            </p>
          </hgroup>
        </section>
        <main className="col-start-1 row-start-2 col-span-1">
          <MovieList
            movies={data?.data || []}
            isLoading={isLoading}
            showPagination
            paginationConfig={{
              page,
            }}
          />
        </main>
        <aside className="w-full md:max-w-[22rem] col-start-2 row-start-2 col-span-1">
          <h2 className="text-2xl font-bold">Películas destacadas</h2>
          <div className="my-5">
            <TopMoviesList />
          </div>
        </aside>
      </div>
    </DefaultLayout>
  );
};
