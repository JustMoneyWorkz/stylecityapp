import StarRating from '../ui/StarRating';

interface Props {
  averageRating: number;
  totalReviews: number;
  onClick: () => void;
}

export default function ReviewsSummary({ averageRating, totalReviews, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 bg-transparent border-none cursor-pointer p-0"
    >
      <StarRating rating={averageRating} size={16} />
      <span className="text-sm font-semibold text-text-primary">{averageRating}</span>
      <span className="text-sm text-text-secondary">({totalReviews} отзывов)</span>
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 text-text-secondary"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </button>
  );
}
