import { useQuery } from "@tanstack/react-query";
import { useDebounce } from "@uidotdev/usehooks";
import { createSearchOptionsQuery } from "../CreateOptionsQuery/createSearchQuery";
import useSearch from "../Store/useSearch";
import type { Movies } from "../Interfaces/IMoviesResults";
import { Link } from "react-router-dom";
import Loading from "./Loading";
import NoDataFound from "./NoDataFound";

const MovieResults = () => {
  const { title, type, year, page, setSearch } = useSearch();
  const debouncedTitle = useDebounce(title, 800);

  const { data, isLoading, isError } = useQuery({
    ...createSearchOptionsQuery(debouncedTitle, type, year, page),
    enabled: !!debouncedTitle,
  });

  if (isLoading) return <Loading />;
  if (data?.Response === "False") return <NoDataFound />;
  if (isError) return <p>Error found</p>;

  // total pages (OMDb returns 10 results per page)
  const totalResults = Number(data?.totalResults) || 0;
  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div>
      {/* Movie Cards */}
      <div>
        {data?.Search?.map((movie: Movies) => (
          <Link to={`/movie/${movie.imdbID}`} key={movie.imdbID}>
            <div className="shadow-xl h-28 p-4 rounded-lg flex items-center bg-white mt-2">
              <img
                className="h-24 w-16 object-cover rounded mr-4"
                src={movie.Poster}
                alt={movie.Title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/MoviePlaceHolder.jpg";
                }}
              />
              <div>
                <p className="font-bold">{movie.Title}</p>
                <p className="text-sm text-gray-500">{movie.Year}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-3 mt-6 flex-wrap">
          <button
            onClick={() => setSearch({ page: Math.max(1, page - 1) })}
            disabled={page === 1}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Prev
          </button>

          <span className="font-medium">
            Page {page} of {totalPages}
          </span>

          <button
            onClick={() => setSearch({ page: Math.min(totalPages, page + 1) })}
            disabled={page === totalPages}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default MovieResults;
