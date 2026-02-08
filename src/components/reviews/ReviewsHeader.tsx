import StarRating from '../ui/StarRating';
import type { Review } from '../../types';

interface Props {
  reviews: Review[];
}

export default function ReviewsHeader({ reviews }: Props) {
  const total = reviews.length;
  const avg = total > 0
    ? (reviews.reduce((s, r) => s + r.rating, 0) / total).toFixed(1)
    : '0.0';
  const counts = [0, 0, 0, 0, 0];
  reviews.forEach((r) => {
    counts[r.rating - 1]++;
  });

  return (
    <div className="flex gap-6 p-4">
      <div className="flex flex-col items-center justify-center">
        <div className="text-4xl font-bold text-text-primary">{avg}</div>
        <StarRating rating={parseFloat(avg)} size={14} />
        <div className="text-xs text-text-secondary mt-1">{total} отзывов</div>
      </div>
      <div className="flex-1 flex flex-col gap-1.5 justify-center">
        {[5, 4, 3, 2, 1].map((star) => {
          const pct = total > 0 ? (counts[star - 1] / total) * 100 : 0;
          return (
            <div key={star} className="flex items-center gap-2">
              <span className="text-xs text-text-secondary w-3 text-right">{star}</span>
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-star rounded-full transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-xs text-text-secondary w-4">{counts[star - 1]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
