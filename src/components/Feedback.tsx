import { useEffect, useRef, useState } from "react";
import FeedbackCard from "./ui/FeedbackCard";
import HeroButton from "./ui/HeroButton";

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
  const [canScrollRight, setCanScrollRight] = useState(true); // assuming starts at left

  useEffect(() => {
    const handleResize = () => setContainerWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Update scroll button visibility on scroll
  useEffect(() => {
    const onScroll = () => {
      if (!carouselRef.current) return;

      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;

      setCanScrollLeft(scrollLeft > 5);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 5);
    };

    const node = carouselRef.current;
    if (node) {
      node.addEventListener("scroll", onScroll);
      // initial check
      onScroll();
    }

    return () => {
      if (node) node.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Responsive widths
  let wrapWidthVw = "90vw";
  if (containerWidth >= 1024) wrapWidthVw = "50vw";
  else if (containerWidth >= 768) wrapWidthVw = "60vw";

  const wrapWidthPx = containerWidth * (parseFloat(wrapWidthVw) / 100);
  const CARD_WIDTH = wrapWidthPx * 0.7;
  const GAP = 24;

  const cardCount = feedbackData.feedbacks.length;
const visibleCount = Math.floor(wrapWidthPx / (CARD_WIDTH + GAP));

// If only peeking the second card, you might subtract less than 1
const maxIndex = Math.max(cardCount - visibleCount, 0);

const scrollToIndex = (idx: number) => {
  if (!carouselRef.current) return;
  // Clamp index so you never scroll into whitespace
  const clampedIdx = Math.min(Math.max(idx, 0), maxIndex);
  carouselRef.current.scrollTo({
    left: clampedIdx * (CARD_WIDTH + GAP),
    behavior: "smooth",
  });
};


  // Track current index manually (optional for button disable)
  const currentIndex = Math.round((carouselRef.current?.scrollLeft ?? 0) / (CARD_WIDTH + GAP));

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
          className="flex flex-row overflow-x-auto snap-x snap-mandatory scrollbar-hide transition-all duration-500 rounded-[28px] bg-transparent"
          style={{
            width: wrapWidthVw,
            scrollPaddingLeft: 0,
          }}
        >
          {feedbackData.feedbacks.map((fb, i) => (
            <div
              key={i}
              className="snap-start flex-shrink-0 mr-6 transition-transform duration-500"
              style={{
                width: CARD_WIDTH,
                minWidth: CARD_WIDTH,
                maxWidth: CARD_WIDTH,
                opacity: 1,
              }}
            >
              <FeedbackCard data={fb} />
            </div>
          ))}
          <div className="flex w-[100px] flex-col text-sm w-full items-center  py-15 px-5 rounded-[28px] feedbackCard-gradient 
    feedbackCard-svg-bg text-white">
          <div>Listenn  More from our student</div>
          <button
      className="px-3 py-1 flex items-center justify-center font-bold text-base"
      style={{
        background: "#2F4DA4",
        color: "#F6F6F6",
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
