import useSearch from "../Store/useSearch";

const Search = () => {
  const { title, type, year, setSearch } = useSearch();

  return (
    <div className="flex flex-wrap gap-3 md:gap-5 items-center w-full">
      {/* Title Input */}
      <input
        placeholder="Search by title"
        value={title ?? ""}
        onChange={(e) => setSearch({ title: e.target.value })}
        className="flex-1 min-w-[150px] border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
      />

      {/* Type Select */}
      <select
        value={type ?? ""}
        onChange={(e) => setSearch({ type: e.target.value })}
        className="flex-1 min-w-[120px] border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
        disabled={!!!title}
      >
        <option value="">All</option>
        <option value="movie">Movie</option>
        <option value="series">Series</option>
        <option value="episode">Episode</option>
      </select>

      {/* Year Input */}
      <input
        type="number"
        placeholder="Year"
        value={year ?? ""}
        disabled={!!!title}
        onChange={(e) =>
          setSearch({
            year: e.target.value ? parseInt(e.target.value) : null,
          })
        }
        className="flex-1 min-w-[100px] border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
};

export default Search;
