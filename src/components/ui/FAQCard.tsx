import { useState, useRef } from "react";

type FAQCardProps = {
  ques: string;
  ans: string;
};

function FAQCard({ ques, ans }: FAQCardProps) {
  const [open, setOpen] = useState(true);
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className="rounded-[25px] faqCard-gradient px-5 py-4 mb-4 transition-all cursor-pointer"
      onClick={() => setOpen((prev) => !prev)}
    >
      <div className="flex justify-between items-center gap-4">
        <span className="w-[95%] text-white font-semibold text-lg leading-snug">{ques}</span>
        <span className="w-6 h-6 flex items-center justify-center bg-white rounded-full border-none ">
          <svg
            className={`w-3 h-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            fill="none"
            stroke="black"
            strokeWidth={3}
            viewBox="0 0 24 24"
          >
            <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      <div
        ref={contentRef}
        style={{
          maxHeight: open
            ? contentRef.current
              ? contentRef.current.scrollHeight + "px"
              : "200px"
            : "0px",
          opacity: open ? 1 : 0,
        }}
        className={`overflow-hidden transition-all duration-500`}
      >
        <hr className="my-2 text-gray-300 font-weight-600" />
        <p className="text-white text-sm font-light mt-3">{ans}</p>
      </div>
    </div>
  );
}

export default FAQCard;
