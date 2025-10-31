export interface Movie {
  id: string;
  title: string;
  description: string;
  image: string | null;
  genres: {
    text: string;
    id: string;
  }[];
  type: {
    text: string;
    id: string;
  };
  rating: number | null;
  votes: number | null;
  releaseYear: number | null;
  runtime: {
    seconds: number;
  } | null;
}
