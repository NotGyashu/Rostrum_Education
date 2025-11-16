import { useState } from "react";
import SelectedCandidate1 from "../assets/SelectedCandidate1.png";
import SelectedCandidate2 from "../assets/SelectedCandidate2.png";
import SelectedCandidate3 from "../assets/SelectedCandidate3.png";
import SelectedCandidate4 from "../assets/SelectedCandidate4.png";
import SelectedCandidate5 from "../assets/SelectedCandidate5.png";
import SelectedCandidate6 from "../assets/SelectedCandidate6.png";

function SelectedCandidates() {
  const candidates = [
    SelectedCandidate1,
    SelectedCandidate2,
    SelectedCandidate3,
    SelectedCandidate4,
    SelectedCandidate5,
    SelectedCandidate6,
  ];

  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
  className="overflow-hidden w-full"
>
  <div className="relative w-full" style={{ height: '100%', overflow: 'hidden' }}>
    <div
      style={{
        transition: 'transform 0.5s ease',
        transform: isHovered ? 'translateY(0)' : 'translateY(50px)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="flex animate-scroll-horizontal"
        style={{ width: 'max-content', alignItems: 'flex-start' }}
      >
        {[...Array(3)].map((_, setIdx) =>
          candidates.map((img, idx) => (
            <div
              key={`set-${setIdx}-${idx}`}
              className="flex-shrink-0 px-4"
              style={{ width: '200px' }}
            >
              <img
                src={img}
                alt={`Selected Candidate ${idx + 1}`}
                className="w-full h-auto object-contain"
                draggable={false}
                style={{ display: 'block', margin: 0 }} // Reset margin & inline spacing
              />
            </div>
          ))
        )}
      </div>
    </div>
  </div>
</section>  
  );
}

export default SelectedCandidates;
