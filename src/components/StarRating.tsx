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
                ? "text-warning"
                : rating >= starValue - 0.5
                ? "text-warning/80"
                : "text-muted-foreground/40"
            }`}
          >
            ★
          </span>
        );
      })}

      <span className="ml-2 text-muted-foreground">({rating})</span>
    </div>
  );
}