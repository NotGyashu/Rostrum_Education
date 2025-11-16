import { useRef, useEffect, useState } from "react";

type ApplicationProcessCardProps = {
  title: string;
  desc: string;
  isExpanded: boolean;
  onToggle: () => void;
};

function ApplicationProcessCard({ title, desc, isExpanded, onToggle }: ApplicationProcessCardProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [maxHeight, setMaxHeight] = useState<string>("0px");

  useEffect(() => {
    if (isExpanded && contentRef.current) {
      setMaxHeight(`${contentRef.current.scrollHeight}px`);
    } else {
      setMaxHeight("0px");
    }
  }, [isExpanded, desc]);

  return (
    <div 
      className="rounded-bl-xl flex flex-col w-full rounded-br-xl overflow-hidden bg-white shadow-sm cursor-pointer"
      onMouseEnter={onToggle}
    >
      {/* Accordion Header */}
      <div
        className="w-full flex items-center justify-between px-5 pt-4 text-left transition-all duration-500"
      >
        <span 
          className={`text-black pr-4 w-[80%] transition-all duration-500 ease-in-out ${
            isExpanded ? "text-[1.1rem] font-semibold" : "text-[1.7rem] font-normal"
          }`}
          style={{ transformOrigin: "left center" }}
        >
          {title}
        </span>
        <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-black text-white">
          <svg 
            width="13" 
            height="6" 
            viewBox="0 0 14 8" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform duration-300"
            style={{ transform: isExpanded ? 'rotate(0deg)' : 'rotate(180deg)' }}
          >
            <path 
              d="M13 7L7 0.999999L1 7" 
              stroke="white" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Accordion Content */}
      <div
        ref={contentRef}
        style={{
          maxHeight: maxHeight,
          opacity: isExpanded ? 1 : 0,
          transition: "max-height 0.5s cubic-bezier(0.4,0,0.2,1), opacity 0.5s cubic-bezier(0.4,0,0.2,1)",
        }}
        className="overflow-hidden flex flex-col gap-4 px-5 pb-4"
      >
        <hr className="text-black font-semibold mt-4" />
        <div className="pt-0 text-sm font-thin text-black leading-relaxed">
          {desc}
        </div>
      </div>
    </div>
  );
}

export default ApplicationProcessCard;
