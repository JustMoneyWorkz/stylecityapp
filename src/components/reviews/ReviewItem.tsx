import StarRating from '../ui/StarRating';
import type { Review } from '../../types';

interface Props {
  review: Review;
}

export default function ReviewItem({ review }: Props) {
  return (
    <div className="px-4 py-3">
      <div className="flex items-center gap-3 mb-2">
        <img
          src={review.avatar}
          alt={review.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <div className="text-sm font-medium text-text-primary">{review.name}</div>
          <div className="text-xs text-text-secondary">{review.date}</div>
        </div>
      </div>
      <StarRating rating={review.rating} size={12} />
      <p className="text-sm text-text-primary mt-2 leading-relaxed">{review.text}</p>
    </div>
  );
}
