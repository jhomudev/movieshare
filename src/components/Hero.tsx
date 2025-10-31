import { SearchInputMovie } from "@/movies/components/SearchInputMovie";

export const Hero = () => {
  return (
    <section className="w-full">
      <div className="w-full image-bg bg-[url('/images/user-hero-bg.jpg')] bg-cover bg-center h-[400px]">
        <div className="container mx-auto px-6 flex flex-col items-center justify-center h-full">
          <h1 className="text-4xl font-bold mb-4">Movieshare</h1>
          <p className="text-lg mb-4">
            Share your favorite movies with your friends
          </p>
          <SearchInputMovie />
        </div>
      </div>
    </section>
  );
};
