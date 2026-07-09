export default function StarRating({ rating = 0 }) {
  const totalStars = 5;

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: totalStars }, (_, index) => {
        const starValue = index + 1;

        return (
          <span
            key={index}
            className={`text-2xl ${
              rating >= starValue
                ? "text-yellow-400"
                : rating >= starValue - 0.5
                ? "text-yellow-300"
                : "text-gray-300"
            }`}
          >
            ★
          </span>
        );
      })}

      <span className="ml-2 text-gray-600">({rating})</span>
    </div>
  );
}