import { movieApi } from "@/api/movieApi";
import { ApiResponse } from "@/api/types";
import { apiResponseAdapter } from "../adapters";

interface Props {
  keyword: string;
}

export const getTitlesByKeyword = async ({ keyword }: Props) => {
  try {
    console.log("getTitlesByKeyword");
    const res = await movieApi.get<ApiResponse>(
      `/titles/search/keyword/${keyword}`,
      {
        params: {
          info: "base_info",
        },
      }
    );
    return apiResponseAdapter(res.data);
  } catch (error) {
    console.log(error);
    return null;
  }
};
