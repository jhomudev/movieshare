import { movieApi } from "@/api/movieApi";
import { TitleApiResponse } from "@/api/types";
import { apiResponseTitleAdapter } from "../adapters";

export const getTitleById = async ({ id }: { id: string }) => {
  try {
    const res = await movieApi.get<{
      results: TitleApiResponse;
    }>(`/titles/${id}`, {
      params: {
        info: "base_info",
      },
    });

    if (res.data) {
      return apiResponseTitleAdapter(res.data.results);
    }
  } catch (error) {
    console.log(error);
    return null;
  }
};
