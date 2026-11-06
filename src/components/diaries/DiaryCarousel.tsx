import { ReactNode } from "react";

interface DiaryCarouselProps {
  children: ReactNode;
}

/**
 * Container for student diaries carousel transitions and navigation (to be implemented in next phase)
 */
export default function DiaryCarousel({ children }: DiaryCarouselProps) {
  return <div className="diary-carousel-container w-full">{children}</div>;
}

