// queries/createSearchOptionsQuery.ts
import { queryOptions } from "@tanstack/react-query";
import type MoviesResults from "../Interfaces/IMoviesResults";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

// Fetch function that only uses arguments
const getMovies = async (title: string | null, type?: string | null, year?: number | null, page?: number): Promise<MoviesResults> => {
  const url = `https://www.omdbapi.com/?apikey=${API_KEY}&s=${title ?? ""}&type=${type ?? ""}&y=${year ?? ""}&page=${page ?? 1}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error("Failed to fetch movies");
  return response.json();
};

// Factory function
export const createSearchOptionsQuery = (
  title: string | null,
  type?: string | null,
  year?: number | null,
  page?: number
) => {
  return queryOptions({
    queryKey: ["movies", { title, type, year, page }],
    queryFn: () => getMovies(title, type, year, page),
    placeholderData: (prev) => prev, 
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 30,
  });
};
