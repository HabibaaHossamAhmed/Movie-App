// queries/createSearchOptionsQuery.ts
import type { UseQueryOptions } from "@tanstack/react-query";
import type IMovie from "../Interfaces/IMovie";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

const getMovie = async (movieId: string): Promise<IMovie> => {
  const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${movieId}`);
  if (!res.ok) throw new Error("Failed to fetch movie");
  return res.json() as Promise<IMovie>;
};

// Return type: UseQueryOptions<IMovie, Error>
export const createMovieOptionsQuery = (movieId: string | null): UseQueryOptions<IMovie, Error> => ({
  queryKey: ["movie", movieId ?? ""], // never undefined
  queryFn: () => getMovie(movieId ?? ""),
  enabled: !!movieId, // prevents the query from running if movieId is null 
  staleTime: 1000 * 60 * 5, // How long the data is considered fresh. //eact Query won’t refetch automatically, even if a component mounts.
  gcTime: 1000 * 60 * 5,// How long inactive queries remain in memory before garbage collection.


});
