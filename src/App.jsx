import { useState, useMemo } from "react";
import moviesData from "./data/movies";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import MovieList from "./components/MovieList";
import MovieModal from "./components/MovieModal";

const DEFAULT_FILTERS = { genre: "All", year: "All Years", rating: 0 };

function getDecade(year) {
  if (year >= 2020) return "2020s";
  if (year >= 2010) return "2010s";
  if (year >= 2000) return "2000s";
  if (year >= 1990) return "1990s";
  return "Before 1990";
}

export default function App() {
  const [movies, setMovies] = useState(moviesData);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const filtered = useMemo(() => {
    return movies.filter((m) => {
      const matchSearch = m.title.toLowerCase().includes(search.toLowerCase());
      const matchGenre = filters.genre === "All" || m.genre.includes(filters.genre);
      const matchYear =
        filters.year === "All Years" || getDecade(m.year) === filters.year;
      const matchRating = m.rating >= filters.rating;
      return matchSearch && matchGenre && matchYear && matchRating;
    });
  }, [movies, search, filters]);

  const handleFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleRate = (id, star) => {
    setMovies((prev) =>
      prev.map((m) => (m.id === id ? { ...m, userRating: star } : m))
    );
    if (selectedMovie?.id === id) {
      setSelectedMovie((prev) => ({ ...prev, userRating: star }));
    }
  };

  const handleMovieClick = (movie) => {
    const latest = movies.find((m) => m.id === movie.id);
    setSelectedMovie(latest || movie);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />

      <div className="bg-gradient-to-b from-gray-900 to-gray-950 py-10 px-4">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Find Your Next{" "}
            <span className="text-yellow-400">Favorite Film</span>
          </h2>
          <p className="text-gray-400 max-w-md text-sm sm:text-base">
            Browse, search, and rate thousands of movies. Your opinions matter.
          </p>
          <SearchBar value={search} onChange={setSearch} />
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <FilterBar
            filters={filters}
            onFilterChange={handleFilter}
            onClear={() => setFilters(DEFAULT_FILTERS)}
          />
          <span className="text-gray-400 text-sm whitespace-nowrap">
            {filtered.length} movie{filtered.length !== 1 ? "s" : ""} found
          </span>
        </div>

        <MovieList
          movies={filtered}
          onMovieClick={handleMovieClick}
          onRate={handleRate}
        />
      </main>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          onRate={handleRate}
        />
      )}
    </div>
  );
}
