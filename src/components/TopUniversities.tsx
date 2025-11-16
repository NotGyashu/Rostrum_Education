import { useState } from "react";
import TopUniversitiesCard from "./ui/TopUniversitiesCard";
import { Link } from "react-router-dom";

interface UniversityList {
  league: string;
  list: string[];  // Array of image paths (imported assets)
}

interface TopUniversitiesData {
  title: string;
  desc: string;
  contactLink: string;
  universities: UniversityList[];
}

interface TopUniversitiesProps {
    data: TopUniversitiesData;
}

// Mapping of university logos to names (you can customize this)
const universityNames: { [key: string]: string } = {
  "Stanford": "Stanford University",
  "MIT": "Massachusetts Institute of Technology",
  "NYU": "New York University",
  "Berkley": "University of California, Berkeley",
  "northeastern": "Northeastern University",
};

function TopUniversities({ data }: TopUniversitiesProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Extract unique league names for tabs
  const tabs = data.universities.map((uni) => uni.league);

  // Get university name from image path
  const getUniversityName = (imagePath: string): string => {
    const fileName = imagePath.split("/").pop()?.split(".")[0] || "";
    return universityNames[fileName] || fileName;
  };

  // Handle tab change with animation
  const handleTabChange = (index: number) => {
    if (index === activeTab) return;
    
    setIsTransitioning(true);
    
    // After fade out, change tab and fade in
    setTimeout(() => {
      setActiveTab(index);
      setIsTransitioning(false);
    }, 400);
  };

  return (
    <section className="py-16 w-full flex flex-col items-center justify-center bg-transparent
">
      {/* Title */}
      <h2 className="text-[#222] font-bold text-3xl md:text-4xl mb-10 text-center tracking-tight px-4">
        {data.title}
      </h2>

      {/* Main Container with tabs and cards */}
      <div className="w-[70%] max-w-[1100px]  bg-transparent relative">
        <div className="flex gap-1 p-0 bg-transparent">
  {tabs.map((tab, index) => {
    // Determine default color by index (even = red, odd = gray)
    const baseColorClass = index % 2 === 0 ? "bg-[#CE1D47]" : "bg-[#CACACA]";
    
    // Active tab styles override background and add shadow
    const activeClass = "bg-[#CE1D47] text-white shadow-lg";

    // Combine classes with hover effect making bg red always
    return (
      <button
        key={index}
        onClick={() => handleTabChange(index)}
        className={`px-6 py-2 rounded-tr-xl min-w-[120px] font-semibold text-base transition-all duration-300 
          ${activeTab === index ? activeClass : `${baseColorClass} text-white`} 
          hover:bg-[#CE1D47]`}
      >
        {tab}
      </button>
    );
  })}
</div>


        {/* Cards Grid */}
        <div 
          className={`topUniversitiesBg p-8 min-h-[350px] transition-opacity duration-1000 ease-in-out ${
            isTransitioning ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 p-6">
            {data.universities[activeTab].list.map((logo, idx) => (
              <TopUniversitiesCard
                key={`${activeTab}-${idx}`}
                logo={logo}
                name={getUniversityName(logo)}
              />
            ))}
          </div>

          {/* Description and Contact Button */}
          <div className="flex flex-col items-center justify-center gap-4 mt-8 pt-6">
            <p className="text-white text-center text-base md:text-lg font-medium max-w-2xl">
              {data.desc}
            </p>
            <Link to="/contact">
              <button className='contact-gradient-button text-white font-semibold py-1 px-6 text-sm rounded-full flex items-center cursor-pointer'>
                <span>Contact Us</span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TopUniversities;