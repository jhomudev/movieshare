import { movieApi } from "@/api/movieApi";
import { ApiParams, ApiResponse } from "@/api/types";
import { apiResponseAdapter } from "../adapters";

export const getMoviesTitles = async ({
  page,
  genre,
  sort,
  limit,
  type,
}: ApiParams) => {
  try {
    const searchParams = new URLSearchParams();
    if (genre) {
      searchParams.set("genre", genre);
    }
    if (type) {
      searchParams.set("titleType", type);
    }
    if (sort) {
      searchParams.set("sort", sort);
    }
    if (limit) {
      searchParams.set("limit", limit.toString());
    }
    if (page) {
      searchParams.set("page", page.toString());
    }

    searchParams.set("info", "base_info");

    const res = await movieApi.get<ApiResponse>("/titles", {
      params: searchParams,
    });

    const data = apiResponseAdapter(res.data);
    return data;
  } catch (error) {
    console.log(error);
    return null;
  }
};
