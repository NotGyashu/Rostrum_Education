import WhyCard from "./ui/WhyCard";

type WhyCardData = {
  logo: string;
  title: string;
  desc: string;
  
};

type WhyProps = {
  data: WhyCardData[];
  why: string;
};

function Why({ data,why }: WhyProps) {
  return (
   <section className="p-20 w-full bg-transparent flex flex-col items-center">
  <h2
    className="text-[#222] font-bold text-[2rem] md:text-[2.4rem] mb-10 text-center tracking-tight"
    style={{ fontFamily: "Satoshi, Inter, Arial, sans-serif" }}>
    {why}
  </h2>
  <div className="w-full flex flex-wrap gap-6 justify-center
    ">
    {data.map((item, i) => (
      <WhyCard key={i} {...item} />
    ))}
  </div>
</section>

  );
}

export default Why;
