import { movieApi } from "@/api/movieApi";

export const getTypes = async () => {
  try {
    const res = await movieApi.get<{ results: string[] }>(
      "/titles/utils/titleTypes"
    );
    if (res.data) {
      return res.data.results;
    }
  } catch (error) {
    console.log(error);
    return null;
  }
};
