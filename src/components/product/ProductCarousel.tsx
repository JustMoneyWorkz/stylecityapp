import { useRef } from 'react';

interface Props {
  images: string[];
}

export default function ProductCarousel({ images }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative">
      <div
        ref={trackRef}
        className="flex overflow-x-auto snap-x scrollbar-hide"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {images.map((img, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-full snap-start"
          >
            <div className="mx-4 rounded-xl overflow-hidden">
              <img
                src={img}
                alt=""
                className="w-full aspect-[10/11] object-cover"
                draggable={false}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
