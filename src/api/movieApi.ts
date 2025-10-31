import axios from "axios";

export const movieApi = axios.create({
  baseURL: "https://moviesdatabase.p.rapidapi.com/",
  headers: {
    "x-rapidapi-key": import.meta.env.SERVER_RAPID_API_KEY,
    "x-rapidapi-host": import.meta.env.SERVER_RAPID_API_HOST,
  },
});
