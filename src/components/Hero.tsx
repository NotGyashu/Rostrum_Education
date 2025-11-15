import USHeroBanner from "../assets/USHeroBanner.png";
import HeroButton from "./ui/HeroButton";

type HeroData = {
  img: string;
  titleFirst: string;
  titleSecond: string;
  desc: string;
};

function Hero({ data }: { data: HeroData }) {
  return (
    <div
      className="relative min-h-[480px] flex items-center justify-center"
      style={{
        backgroundImage: `url(${USHeroBanner})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Dark transparent overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Main content centered */}
      <div className="relative z-10 text-center flex flex-col items-center justify-center w-full px-4 pt-16 pb-10">
        <h1 className="text-white font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-2" style={{ fontFamily: "Satoshi, Inter, Arial, sans-serif" }}>
          {data.titleFirst}<br />
          <span className="block">{data.titleSecond}</span>
        </h1>
        <p className="text-white text-lg md:text-xl font-light max-w-2xl mx-auto mb-8">
          {data.desc}
        </p>
        {/* Buttons */}
        <div className="flex gap-6 items-center justify-center mt-2">
         
          <HeroButton label="Download Guide" color="#3458b1" link="/contact" />
          <HeroButton label="Speak to an Expert" color="#e03c55" link="/contact"    />
        </div>
      </div>
    </div>
  );
}

export default Hero;
