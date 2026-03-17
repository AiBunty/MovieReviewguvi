import MovieCard from "./MovieCard";
import { Film } from "lucide-react";

export default function MovieList({ movies, onMovieClick, onRate }) {
  if (movies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <Film className="w-16 h-16 text-gray-600 mb-4" />
        <h3 className="text-gray-400 text-xl font-semibold mb-2">No movies found</h3>
        <p className="text-gray-500 text-sm">Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onClick={onMovieClick}
          onRate={onRate}
        />
      ))}
    </div>
  );
}
