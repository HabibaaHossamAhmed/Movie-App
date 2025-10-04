import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { createMovieOptionsQuery } from "../CreateOptionsQuery/createMovieQuery";
import Loading from "./Loading";
import NoDataFound from "./NoDataFound";

const Movie = () => {
  const { id: movieId } = useParams(); // dynamic route param

  const { data, isLoading, isError } = useQuery(
    createMovieOptionsQuery(movieId ?? null)
  );
  if (isLoading) return <Loading />;
  if (isError) return <p>Error found</p>;
  if (data?.Response === "False") return <NoDataFound />;

  return (
    <div className="max-w-5xl mx-auto mt-10 flex flex-col md:flex-row gap-6 bg-gray-100 p-6 rounded-lg shadow-lg">
      {/* Poster */}

      <img
        src={data?.Poster}
        alt="Sorry! Image not available at this time"
        onError={(e) => {
          e.currentTarget.onerror = null; // prevent infinite loop if fallback also fails
          e.currentTarget.src = "../../public/MoviePlaceHolder.jpg"; // path to fallback image
        }}
      />

      {/* Movie Info */}
      <div className="flex-1 flex flex-col gap-2">
        {/* Title & Year */}
        <h1 className="text-3xl font-bold">
          {data?.Title}{" "}
          <span className="text-gray-500 text-xl">({data?.Year})</span>
        </h1>

        {/* Ratings */}
        <div className="flex items-center gap-4 mt-1">
          <span className="text-yellow-500 font-semibold">
            {data?.imdbRating} ⭐ IMDb
          </span>
          {data?.Ratings.map((r, i) => (
            <span key={i} className="text-gray-600">
              {r.Source}: {r.Value}
            </span>
          ))}
        </div>

        {/* Genre & Runtime */}
        <p className="text-gray-700 font-medium mt-1">
          {data?.Genre} | {data?.Runtime} | {data?.Rated}
        </p>

        {/* Plot */}
        <p className="text-gray-600 mt-4">{data?.Plot}</p>

        {/* Metadata */}
        <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-700">
          <span>
            <strong>Director:</strong> {data?.Director}
          </span>
          <span>
            <strong>Writer:</strong> {data?.Writer}
          </span>
          <span>
            <strong>Actors:</strong> {data?.Actors}
          </span>
          <span>
            <strong>Language:</strong> {data?.Language}
          </span>
          <span>
            <strong>Country:</strong> {data?.Country}
          </span>
          <span>
            <strong>Awards:</strong> {data?.Awards}
          </span>
          <span>
            <strong>Box Office:</strong> {data?.BoxOffice}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Movie;
