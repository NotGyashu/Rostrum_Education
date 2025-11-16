interface SupportCardProps {
  data: {
    title: string;
    desc: string;
    img: string;
  };
}

function SupportCard({ data }: SupportCardProps) {
  const { title, desc, img } = data;

  return (
    <div className="flex items-stretch bg-[#152F7A] rounded-[3.5rem] supportCard-shadow  mx-auto">
      {/* Left side - Text content */}
      <div className="flex-1 p-8 lg:p-12 flex flex-col justify-center">
        <h3 className="text-white text-[1rem] font-bold mb-4 leading-tight">
          {title}
        </h3>
        <p className="text-white text-[0.75rem] font-thin  leading-relaxed">
          {desc}
        </p>
      </div>

      {/* Right side - Image */}
      <div className="w-[40%] lg:w-[35%] flex-shrink-0  overflow-hidden">
        <img 
          src={img} 
          alt={title} 
          className="w-full h-full object-cover"
          draggable={false}
        />
      </div>
    </div>
  );
}

export default SupportCard;
