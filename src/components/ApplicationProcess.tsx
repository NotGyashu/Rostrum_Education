import { useState } from "react";
import ApplicationProcessCard from "./ui/ApplicationProcessCard";

// Define a type for each step
interface Step {
  title: string;
  desc: string;
}

// Define a type for each country's process
interface CountryProcess {
  name: string;
  steps: Step[];
}

// Root application process interface
interface ApplicationProcessProps {
  title: string;
  CountryWiseProcess: CountryProcess[];
}

function ApplicationProcess({ data }: { data: ApplicationProcessProps }) {
  const [activeTab, setActiveTab] = useState(0);
  const [expandedSteps, setExpandedSteps] = useState<Set<number>>(new Set([0])); // Open first card by default
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Extract country names for tabs
  const tabs = data.CountryWiseProcess.map((country) => country.name);

  // Handle tab change with animation
  const handleTabChange = (index: number) => {
    if (index === activeTab) return;
    
    setIsTransitioning(true);
    setExpandedSteps(new Set([0])); // Open only first card on tab change
    
    setTimeout(() => {
      setActiveTab(index);
      setIsTransitioning(false);
    }, 300);
  };

  // Toggle accordion - independent state for each card
  const toggleStep = (index: number) => {
    setExpandedSteps((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  return (
    <section className="py-16 w-full flex flex-col items-center justify-center">
      {/* Title */}
      <h2 className="text-[#222] font-bold text-3xl md:text-4xl mb-16 text-center tracking-tight px-4 max-w-4xl">
        {data.title}
      </h2>

      {/* Main Container with tabs and steps */}
      <div className="w-[90%] max-w-[700px] bg-transparent relative">
        {/* Tabs */}
        <div className="flex gap-1 p-0 bg-transparent mb-0">
          {tabs.map((tab, index) => {
            // Determine default color by index (even = red, odd = gray)
            const baseColorClass = index % 2 === 0 ? "bg-[#CE1D47]" : "bg-[#CACACA]";
            
            // Active tab styles override background and add shadow
            const activeClass = "bg-[#CE1D47] text-white shadow-lg";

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

        {/* Steps Accordion */}
        <div 
          className={`bg-transparent rounded-b-3xl rounded-tr-3xl transition-opacity duration-1000 ease-in-out ${
            isTransitioning ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="space-y-3">
            {data.CountryWiseProcess[activeTab].steps.map((step, idx) => (
              <ApplicationProcessCard
                key={`${activeTab}-${idx}`}
                title={step.title}
                desc={step.desc}
                isExpanded={expandedSteps.has(idx)}
                onToggle={() => toggleStep(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ApplicationProcess;
