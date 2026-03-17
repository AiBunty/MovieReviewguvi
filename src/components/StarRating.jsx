import { Star } from "lucide-react";

export default function StarRating({ rating, onRate, size = "md", readOnly = false }) {
  const sizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-7 h-7",
  };

  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(rating);
        return (
          <button
            key={star}
            onClick={() => !readOnly && onRate && onRate(star)}
            disabled={readOnly}
            className={`transition-transform ${
              readOnly ? "cursor-default" : "cursor-pointer hover:scale-125 active:scale-110"
            }`}
            title={readOnly ? undefined : `Rate ${star} star${star > 1 ? "s" : ""}`}
          >
            <Star
              className={`${sizes[size]} ${
                filled
                  ? "text-yellow-400 fill-yellow-400"
                  : "text-gray-500 fill-transparent"
              } transition-colors`}
            />
          </button>
        );
      })}
    </div>
  );
}
