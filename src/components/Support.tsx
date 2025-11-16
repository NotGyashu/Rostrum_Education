import SupportCard from "./ui/SupportCard";

interface SupportAdvantage {
  title: string;
  desc: string;
  img: string;
}

interface SupportDataType {
  title: string;
  Advantages: SupportAdvantage[];
}

interface SupportProps {
  data: SupportDataType;
}

function Support({ data }: SupportProps) {
  return (
    <section className="relative  w-full bg-white" style={{ scrollSnapType: 'y mandatory' }}>
      {/* Title - Becomes sticky at top */}
      <div className="sticky top-0   w-full bg-white py-8 flex justify-center">
        <h2 className="text-[#222] font-bold text-3xl md:text-4xl text-center tracking-tight px-4">
          {data.title}
        </h2>
      </div>

      {/* Support Cards Container - Creates scroll space with cards centered */}
      <div className="relative w-full flex flex-col items-center gap-24">
        {data.Advantages.map((adv, idx) => (
          <div
            key={idx}
            className="sticky w-[60%]"
            style={{
              top: `calc(50vh - 150px + ${idx * 20}px)`,
              zIndex: 50 + idx,
              scrollSnapAlign: 'start',
            }}
          >
            <SupportCard data={adv} />
          </div>
        ))}
      </div>
      {/* Extra space to allow last card to scroll up */}
      <div style={{ height: '20vh' }}></div>
    </section>
  );
}

export default Support;
