export interface ApiParams {
  page?: number;
  genre?: string;
  sort?: "year.incr" | "year.decr";
  limit?: number;
  type?: Type;
  list?: List;
}

export enum List {
  MOST_POP_MOVIES = "most_pop_movies",
  MOST_POP_SERIES = "most_pop_series",
  TOP_BOXOFFICE_200 = "top_boxoffice_200",
  TOP_BOXOFFICE_LAST_WEEKEND_10 = "top_boxoffice_last_weekend_10",
  TOP_RATED_250 = "top_rated_250",
  TOP_RATED_ENGLISH_250 = "top_rated_english_250",
  TOP_RATED_LOWEST_100 = "top_rated_lowest_100",
  TOP_RATED_SERIES_250 = "top_rated_series_250",
  TITLES = "titles",
}

export enum Type {
  MOVIE = "movie",
  MUSIC_VIDEO = "musicVideo",
  PODCAST_EPISODE = "podcastEpisode",
  PODCAST_SERIES = "podcastSeries",
  SHORT = "short",
  TV_EPISODE = "tvEpisode",
  TV_MINI_SERIES = "tvMiniSeries",
  TV_MOVIE = "tvMovie",
  TV_PILOT = "tvPilot",
  TV_SERIES = "tvSeries",
  TV_SHORT = "tvShort",
  TV_SPECIAL = "tvSpecial",
  VIDEO = "video",
  VIDEO_GAME = "videoGame",
}

export interface ApiResponse {
  message?: string /* si hay error sale esto message */;
  page: number;
  next: string;
  entries: number;
  results: TitleApiResponse[];
}

export interface TitleApiResponse {
  _id: string;
  id: string;
  ratingsSummary: RatingsSummary;
  episodes: number | null;
  primaryImage: PrimaryImage | null;
  titleType: TitleType;
  genres: Genres | null;
  titleText: TitleText;
  originalTitleText: TitleText;
  releaseYear: ReleaseYear;
  releaseDate: ReleaseDate | null;
  runtime: Runtime | null;
  plot: Plot | null;
}

export interface Plot {
  plotText: {
    plainText: string;
  };
}

export interface Genres {
  genres: Genre[];
}

export interface Genre {
  text: string;
  id: string;
}

export interface TitleText {
  text: string;
}

export interface PrimaryImage {
  id: string;
  width: number;
  height: number;
  url: string;
  caption: string;
}

export interface RatingsSummary {
  aggregateRating: number;
  voteCount: number;
}

export interface ReleaseDate {
  day: number | null;
  month: number | null;
  year: number | null;
}

export interface ReleaseYear {
  year: number | null;
  endYear: null;
}

export interface Runtime {
  seconds: number;
}

export interface TitleType {
  text: string;
  id: string;
  isSeries: boolean;
  isEpisode: boolean;
}
