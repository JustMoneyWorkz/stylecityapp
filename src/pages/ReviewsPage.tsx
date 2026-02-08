import TopBar from '../components/layout/TopBar';
import ReviewsHeader from '../components/reviews/ReviewsHeader';
import ReviewItem from '../components/reviews/ReviewItem';
import { reviews } from '../data/reviews';

interface Props {
  productId: number;
  onBack: () => void;
}

export default function ReviewsPage({ productId: _productId, onBack }: Props) {
  return (
    <div className="flex flex-col h-full bg-bg">
      <TopBar title="Отзывы" onBack={onBack} />
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <ReviewsHeader reviews={reviews} />
        <div className="border-t border-divider">
          {reviews.map((r, i) => (
            <div key={i}>
              <ReviewItem review={r} />
              {i < reviews.length - 1 && <div className="border-b border-divider mx-4" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
