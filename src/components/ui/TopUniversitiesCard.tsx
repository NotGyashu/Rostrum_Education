type TopUniversitiesCardProps = {
  logo: string;
  name: string;
};

function TopUniversitiesCard({ logo, name }: TopUniversitiesCardProps) {
  return (
   <div
  className="flex text-black py-8 px-4 items-center justify-center"
  style={{
    background:
      "linear-gradient(0deg, rgba(243,243,243,0.6), rgba(243,243,243,0.6)), linear-gradient(180deg, rgba(255,255,255,0) 39.42%, #FFFFFF 100%)",
    boxShadow: "0px 4px 20px 0px rgba(60, 60, 80, 0.13)",
    borderRadius: "24px",
  }}
>
      <div className="flex flex-col transition-transform duration-300 hover:scale-115 items-center justify-start">
      <img
          src={logo}
          alt={name}
          draggable={false}
          className=" mb-4"
          style={{
            width: "100px",
            height: "90px",
                  // Set maximum height           // Let width scale naturally
            objectFit: "contain",    // Prevent stretching
            display: "block",        // Removes inline spacing issues
            marginBottom: "12px"
          }}
        />
      <div className="font-medium text-[.85rem] text-center mt-4 mb-1 tracking-tight" style={{fontFamily: "inherit"}}>
        {name}
      </div>
      </div>
    </div>
  );
}

export default TopUniversitiesCard;
