import StarRating from "./StarRating";

export default function MovieCard({ movie, onClick, onRate }) {
  const handleRate = (e, star) => {
    e.stopPropagation();
    onRate(movie.id, star);
  };

  return (
    <div
      onClick={() => onClick(movie)}
      className="bg-gray-800 rounded-2xl overflow-hidden cursor-pointer group hover:shadow-2xl hover:shadow-yellow-400/10 hover:-translate-y-1 transition-all duration-300 border border-gray-700 hover:border-yellow-400/40 flex flex-col"
    >
      {/* Poster */}
      <div className="relative overflow-hidden aspect-[2/3] bg-gray-700">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            e.target.src =
              "https://placehold.co/300x450/1f2937/6b7280?text=No+Poster";
          }}
        />
        {/* Year badge */}
        <span className="absolute top-2 left-2 bg-gray-900/80 backdrop-blur text-yellow-400 text-xs font-semibold px-2 py-1 rounded-full">
          {movie.year}
        </span>
        {/* User rating badge */}
        {movie.userRating > 0 && (
          <span className="absolute top-2 right-2 bg-yellow-400 text-gray-900 text-xs font-bold px-2 py-1 rounded-full">
            ★ {movie.userRating}/5
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="text-white font-semibold text-base leading-snug line-clamp-2 group-hover:text-yellow-400 transition-colors">
          {movie.title}
        </h3>

        {/* Genres */}
        <div className="flex flex-wrap gap-1">
          {movie.genre.slice(0, 2).map((g) => (
            <span
              key={g}
              className="bg-gray-700 text-gray-300 text-xs px-2 py-0.5 rounded-full"
            >
              {g}
            </span>
          ))}
        </div>

        {/* Avg rating */}
        <div className="flex items-center gap-2 mt-auto pt-2">
          <StarRating rating={movie.rating} readOnly size="sm" />
          <span className="text-yellow-400 text-sm font-medium">{movie.rating}</span>
        </div>

        {/* User rating */}
        <div className="border-t border-gray-700 pt-2">
          <p className="text-xs text-gray-400 mb-1">Your Rating:</p>
          <div onClick={(e) => e.stopPropagation()}>
            <StarRating
              rating={movie.userRating}
              onRate={(star) => onRate(movie.id, star)}
              size="sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
