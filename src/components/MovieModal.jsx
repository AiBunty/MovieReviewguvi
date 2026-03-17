import { useEffect } from "react";
import { X, Clock, Globe, User, Users, Star } from "lucide-react";
import StarRating from "./StarRating";

export default function MovieModal({ movie, onClose, onRate }) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  if (!movie) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative">
          {/* Backdrop banner */}
          <div className="h-48 bg-gradient-to-br from-gray-700 to-gray-900 overflow-hidden rounded-t-2xl">
            <img
              src={movie.poster}
              alt=""
              className="w-full h-full object-cover opacity-20 blur-sm scale-105"
            />
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-gray-900/80 text-gray-400 hover:text-white rounded-full p-1.5 transition"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Poster + title overlay */}
          <div className="absolute -bottom-12 left-6 flex items-end gap-4">
            <img
              src={movie.poster}
              alt={movie.title}
              className="w-24 rounded-xl border-2 border-gray-700 shadow-xl"
              onError={(e) => {
                e.target.src =
                  "https://placehold.co/96x144/1f2937/6b7280?text=No+Poster";
              }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="px-6 pt-16 pb-6">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
            <div>
              <h2 className="text-white text-2xl font-bold leading-tight">{movie.title}</h2>
              <p className="text-gray-400 text-sm mt-1">{movie.year}</p>
            </div>
            <div className="flex items-center gap-2 bg-gray-800 rounded-xl px-3 py-2">
              <Star className="text-yellow-400 fill-yellow-400 w-5 h-5" />
              <span className="text-yellow-400 font-bold text-lg">{movie.rating}</span>
              <span className="text-gray-500 text-sm">/5</span>
            </div>
          </div>

          {/* Genres */}
          <div className="flex flex-wrap gap-2 mb-5">
            {movie.genre.map((g) => (
              <span
                key={g}
                className="bg-yellow-400/10 text-yellow-400 border border-yellow-400/20 text-xs px-3 py-1 rounded-full font-medium"
              >
                {g}
              </span>
            ))}
          </div>

          {/* Description */}
          <p className="text-gray-300 text-sm leading-relaxed mb-6">{movie.description}</p>

          {/* Details grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-sm">
            <div className="flex items-center gap-2 text-gray-300">
              <User className="w-4 h-4 text-yellow-400 shrink-0" />
              <span className="text-gray-500">Director:</span>
              <span className="font-medium">{movie.director}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <Clock className="w-4 h-4 text-yellow-400 shrink-0" />
              <span className="text-gray-500">Runtime:</span>
              <span className="font-medium">{movie.runtime}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-300">
              <Globe className="w-4 h-4 text-yellow-400 shrink-0" />
              <span className="text-gray-500">Language:</span>
              <span className="font-medium">{movie.language}</span>
            </div>
          </div>

          {/* Cast */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-4 h-4 text-yellow-400" />
              <h3 className="text-white font-semibold text-sm">Cast</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {movie.cast.map((actor) => (
                <span
                  key={actor}
                  className="bg-gray-800 text-gray-300 text-xs px-3 py-1.5 rounded-full border border-gray-700"
                >
                  {actor}
                </span>
              ))}
            </div>
          </div>

          {/* User rating */}
          <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
            <h3 className="text-white font-semibold text-sm mb-3">Rate this Movie</h3>
            <div className="flex items-center gap-4">
              <StarRating
                rating={movie.userRating}
                onRate={(star) => onRate(movie.id, star)}
                size="lg"
              />
              {movie.userRating > 0 ? (
                <span className="text-yellow-400 font-semibold text-sm">
                  You rated: {movie.userRating}/5
                </span>
              ) : (
                <span className="text-gray-500 text-sm">Click to rate</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
