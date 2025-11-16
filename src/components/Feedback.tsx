import { useEffect, useRef, useState } from "react";
import FeedbackCard, { PROFILE_SECTION_WIDTH } from "./ui/FeedbackCard";

type SingleFeedback = {
  img: string;
  name: string;
  university: string;
  feedback: string;
};

type FeedbackData = {
  title: string;
  desc: string;
  feedbacks: SingleFeedback[];
};

type FeedbackProps = {
  feedbackData: FeedbackData;
};

function Feedback({ feedbackData }: FeedbackProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(window.innerWidth);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Total feedback cards (excluding More card from regular navigation)
  const feedbackCount = feedbackData.feedbacks.length;
  // Max index should be feedbackCount - 1, so last position shows last feedback + More card peek
  const maxIndex = feedbackCount - 1;

  // Responsive container widths
  let containerWidthVw = 90;
  if (containerWidth >= 1024) containerWidthVw = 50;
  else if (containerWidth >= 768) containerWidthVw = 70;

  const containerWidthPx = (containerWidth * containerWidthVw) / 100;
  
  // Card width calculation: container width minus peek width (profile section + gap)
  const GAP = 16; // Gap between cards
  const PEEK_WIDTH = PROFILE_SECTION_WIDTH + GAP; // Show only profile section as peek
  const CARD_WIDTH = containerWidthPx - PEEK_WIDTH;

  useEffect(() => {
    const handleResize = () => setContainerWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Update scroll button visibility based on current index
  useEffect(() => {
    setCanScrollLeft(currentIndex > 0);
    setCanScrollRight(currentIndex < maxIndex);
  }, [currentIndex, maxIndex]);

  const scrollToIndex = (idx: number) => {
    if (!carouselRef.current) return;
    const clampedIdx = Math.min(Math.max(idx, 0), maxIndex);
    setCurrentIndex(clampedIdx);
    
    // Subtle spring animation with slight overshoot
    const targetPosition = clampedIdx * (CARD_WIDTH + GAP);
    const startPosition = carouselRef.current.scrollLeft;
    const distance = targetPosition - startPosition;
    const duration = 1500; // milliseconds
    const startTime = performance.now();

    // Subtle spring easing - small overshoot only
    const easeOutBack = (t: number): number => {
      const c1 = 1.4; // Reduced from default 1.70158 for subtler effect
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    };

    const animateScroll = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutBack(progress);
      
      if (carouselRef.current) {
        carouselRef.current.scrollLeft = startPosition + distance * easedProgress;
      }

      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      }
    };

    requestAnimationFrame(animateScroll);
  };

  return (
    <section className="py-14 w-full flex flex-col items-center justify-center feedback-gradient">
      <h2 className="text-[#222] font-bold text-3xl md:text-4xl mb-8 text-center tracking-tight">
        {feedbackData.title}
      </h2>
      <p className="text-[#444B54] text-base font-normal text-center mb-16 max-w-2xl mx-auto">
        {feedbackData.desc}
      </p>
      <div className="relative w-full flex justify-center items-center">
        <div
          ref={carouselRef}
          className="flex flex-row overflow-x-hidden scrollbar-hide rounded-[28px] bg-transparent"
          style={{
            width: `${containerWidthPx}px`,
            scrollSnapType: "none",
          }}
        >
          {feedbackData.feedbacks.map((fb, i) => (
            <div
              key={i}
              className="flex-shrink-0"
              style={{
                width: `${CARD_WIDTH}px`,
                minWidth: `${CARD_WIDTH}px`,
                marginRight: `${GAP}px`,
              }}
            >
              <FeedbackCard data={fb} />
            </div>
          ))}
          {/* More Card */}
          <div 
            className="flex-shrink-0 flex flex-col items-center justify-center gap-4 py-10 px-6 rounded-[28px] feedbackCard-gradient feedbackCard-svg-bg text-white text-center overflow-hidden"
            style={{
              width: "160px"
            }}
          >
            <div className="text-sm sm:text-base font-medium px-2 break-words w-full">
              More from our students
            </div>
            <button
              className="px-4  flex items-center justify-center font-bold text-sm sm:text-base whitespace-nowrap"
              style={{
                background: "white",
                color: "#2F4DA4",
                fontFamily: "Satoshi, Inter, Arial, sans-serif",
                boxShadow: "0 2px 10px 0 rgba(0,0,0,0.13)",
                borderRadius: "0px 10px 0px 10px",
              }}
            >
              More
            </button>
          </div>
        </div>

        {/* Right arrow button */}
        {canScrollRight && (
          <button
             className="arrow-glossy absolute right-[10vw] top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-xl border-0"
            onClick={() => scrollToIndex(currentIndex + 1)}
            aria-label="Next"
          >
            <span className="text-2xl text-black">→</span>
          </button>
        )}

        {/* Left arrow button */}
        {canScrollLeft && (
          <button
              className="arrow-glossy absolute left-[10vw] top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-xl border-0"
            onClick={() => scrollToIndex(currentIndex - 1)}
            aria-label="Previous"
          >
            <span className="text-2xl text-black">←</span>
          </button>
        )}
      </div>
    </section>
  );
}

export default Feedback;
