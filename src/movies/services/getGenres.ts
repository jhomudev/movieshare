import { movieApi } from "@/api/movieApi";

export const getGenres = async () => {
  try {
    const res = await movieApi.get<{ results: string[] }>(
      "titles/utils/genres"
    );
    if (res.data) {
      return res.data.results;
    }
  } catch (error) {
    console.log(error);
    return null;
  }
};
