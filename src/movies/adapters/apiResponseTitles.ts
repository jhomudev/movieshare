import { ApiResponse, TitleApiResponse } from "@/api/types";
import { Movie } from "../types";

export const apiResponseAdapter = (res: ApiResponse) => {
  return {
    data: res.results.map(apiResponseTitleAdapter),
    page: res.page,
    nextPage: res.next,
    entries: res.entries,
  };
};

export const apiResponseTitleAdapter = (res: TitleApiResponse): Movie => {
  return {
    id: res.id,
    title: res.titleText.text,
    description: res.plot?.plotText?.plainText
      ? res.plot.plotText.plainText
      : "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum libero dolorum delectus saepe quo tenetur illo omnis mollitia placeat laborum pariatur at, unde aliquam corporis reiciendis molestiae deleniti rem aspernatur consectetur eius quas eos? Qui molestias ea repellendus quidem vitae!",
    rating: res.ratingsSummary.aggregateRating,
    votes: res.ratingsSummary.voteCount,
    image: res.primaryImage?.url ? res.primaryImage.url : null,
    genres: res.genres?.genres || [],
    runtime: res.runtime,
    type: res.titleType,
    releaseYear: res.releaseDate?.year ? res.releaseDate.year : null,
  };
};
