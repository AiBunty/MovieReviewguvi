import { ALL_GENRES, YEARS, RATINGS } from "../data/filters";
import { SlidersHorizontal } from "lucide-react";

export default function FilterBar({ filters, onFilterChange, onClear }) {
  const hasActiveFilters =
    filters.genre !== "All" || filters.year !== "All Years" || filters.rating !== 0;

  return (
    <div className="flex flex-wrap gap-3 items-center">
      <SlidersHorizontal className="text-yellow-400 w-5 h-5 hidden sm:block" />

      {/* Genre filter */}
      <select
        value={filters.genre}
        onChange={(e) => onFilterChange("genre", e.target.value)}
        className="bg-gray-800 text-white border border-gray-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-yellow-400 cursor-pointer"
      >
        <option value="All">All Genres</option>
        {ALL_GENRES.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>

      {/* Year filter */}
      <select
        value={filters.year}
        onChange={(e) => onFilterChange("year", e.target.value)}
        className="bg-gray-800 text-white border border-gray-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-yellow-400 cursor-pointer"
      >
        {YEARS.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>

      {/* Rating filter */}
      <select
        value={filters.rating}
        onChange={(e) => onFilterChange("rating", parseFloat(e.target.value))}
        className="bg-gray-800 text-white border border-gray-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-yellow-400 cursor-pointer"
      >
        {RATINGS.map((r) => (
          <option key={r.label} value={r.value}>
            {r.label}
          </option>
        ))}
      </select>

      {/* Clear filters */}
      {hasActiveFilters && (
        <button
          onClick={onClear}
          className="text-sm text-yellow-400 hover:text-yellow-300 underline transition"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
