import { useState } from "react";

type WhyCardProps = {
  logo: string; // imported svg/module or string URL
  title: string;
  desc: string;
};

function WhyCard({ logo, title, desc }: WhyCardProps) {
  const [hover, setHover] = useState(false);
  const baseWidth = 340; // px
  const baseHeight = 140; // px
  const scale = 1.1;

  return (
    <div
  className="flex items-center bg-white border border-transparent hover:border-[#0b084f] rounded-xl p-3 whyCard-shadow cursor-pointer"
  style={{
    width: hover ? `${baseWidth * scale}px` : `${baseWidth}px`,
    height: hover ? `${baseHeight * scale}px` : `${baseHeight}px`,
    transition: "width 0.5s ease, height 0.5s ease, border-color 0.5s ease",
  }}
  onMouseEnter={() => setHover(true)}
  onMouseLeave={() => setHover(false)}
>
      {logo && (
        <img src={logo} alt={title} className="w-14 h-14 object-contain mr-4 flex-shrink-0" />
      )}
      <div>
        <h3 className="text-[#222] font-bold text-base mb-1" style={{ fontFamily: "Satoshi, Inter, Arial, sans-serif" }}>
          {title}
        </h3>
        <p className="text-gray-700 font-light text-xs">{desc}</p>
      </div>
    </div>
  );
}

export default WhyCard;
