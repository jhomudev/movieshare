import DefaultLayout from "@/layouts/default";
import { OtherPelisList, SimilarTitlesList } from "@/movies/components";
import { TopMoviesList } from "@/movies/components/TopMoviesList";
import { useTitleById } from "@/movies/hooks";
import { timeToHoursMinutes } from "@/utils";
import { Image } from "@heroui/image";
import { BreadcrumbItem, Breadcrumbs } from "@heroui/breadcrumbs";
import { Skeleton } from "@heroui/skeleton";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

export const MoviePage = () => {
  const { id } = useParams<{ id: string }>();

  if (!id) return null;

  const { title, isLoading } = useTitleById({ id });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <DefaultLayout>
      <div className="w-full my-5 space-y-10">
        {isLoading ? (
          <div className="container flex gap-10">
            <div className="poster w-full md:max-w-[13rem]">
              <Skeleton className="w-full aspect-[2/3] object-cover rounded-lg" />
            </div>
            <div className="flex-1 info space-y-5 text-foreground-500">
              <Skeleton className="w-full max-w-sm h-8 mb-5 rounded-lg" />
              <Skeleton className="w-full h-6 rounded-lg" />
              <Skeleton className="w-full h-6 rounded-lg" />
              <Skeleton className="w-full h-6 rounded-lg" />
            </div>
          </div>
        ) : (
          title && (
            <>
              <div className="container">
                <Breadcrumbs>
                  <BreadcrumbItem href="/">Home</BreadcrumbItem>
                  <BreadcrumbItem href={`/categorias/${title.type.id}`}>
                    {title.type.text}
                  </BreadcrumbItem>
                  <BreadcrumbItem href={`/películas/${title.id}`}>
                    {title.title}
                  </BreadcrumbItem>
                </Breadcrumbs>
              </div>
              <section className="container flex gap-10 mx-auto">
                <div
                  style={{
                    backgroundImage: `url('${title.image || "/images/image-poster-default.png"}')`,
                  }}
                  className={`-z-10 front-bg mask-b-from-50% mask-b-to-80% absolute w-full h-dvh left-0 top-0 bg-cover`}
                >
                  <div className="backdrop-opacity-10 bg-background/80 absolute w-full h-full left-0 top-0"></div>
                </div>
                <div className="poster w-full md:max-w-[13rem]">
                  <Image
                    alt={title.title}
                    className="w-full aspect-[2/3] object-cover"
                    radius="lg"
                    shadow="sm"
                    src={title?.image || "/images/image-poster-default.png"}
                    width="100%"
                  />
                </div>
                <div className="info space-y-5 text-foreground-500">
                  <h1 className="uppercase text-balance text-foreground font-dosis text-2xl font-bold">
                    {title.title}
                  </h1>
                  <p className="flex items-center gap-2">
                    <span className="text-warning text-xl">
                      <strong className="font-bold text-2xl">
                        {title.rating}
                      </strong>
                      /10
                    </span>
                    <span className="text-foreground">
                      {title.runtime
                        ? timeToHoursMinutes(title.runtime.seconds)
                        : "--h --m --s"}
                    </span>
                  </p>
                  <p className="text-pretty">
                    {title?.description ||
                      " Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis totam facilis labore perspiciatis esse minus quae corporis dolores quos ipsa nostrum, amet recusandae veniam voluptates natus. Ea nihil itaque aperiam?"}
                  </p>
                  <p className="flex items-center gap-2">
                    Géneros:{" "}
                    <span className="text-foreground flex gap-2 items-center">
                      {title.genres?.length > 0
                        ? title.genres.map((genre) => (
                            <Link key={genre.id} to={`/generos/${genre.id}`}>
                              {genre.text}
                            </Link>
                          ))
                        : "--"}
                    </span>
                  </p>
                </div>
              </section>
              <main className="container mx-auto">
                <div className="video aspect-video w-full bg-foreground">
                  {title.description}
                </div>
              </main>
              <div className="flex flex-col md:grid  md:grid-cols-[1fr_22rem] gap-10 container">
                <section className="similiar col-start-1 row-start-1 col-span-1">
                  <h2 className="text-2xl font-bold">
                    Películas similares a {title.title}
                  </h2>
                  <div className="my-5">
                    <SimilarTitlesList title={title} />
                  </div>
                </section>
                <section className="otras-pelis col-start-1 row-start-2 col-span-1">
                  <h2 className="text-2xl font-bold">Otras películas</h2>
                  <div className="w-full my-5">
                    <OtherPelisList title={title} />
                  </div>
                </section>
                <aside className="pels-destacadas row-start-1 col-start-2 row-span-2 col-span-1">
                  <h2 className="text-2xl font-bold">Películas destacadas</h2>
                  <div className="w-full my-5">
                    <TopMoviesList />
                  </div>
                </aside>
              </div>
            </>
          )
        )}
      </div>
    </DefaultLayout>
  );
};
