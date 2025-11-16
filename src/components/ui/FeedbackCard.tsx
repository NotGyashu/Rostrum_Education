type SingleFeedback = {
  img: string;
  name: string;
  university: string;
  feedback: string;
};

// Fixed width for the profile section to ensure consistent peek
export const PROFILE_SECTION_WIDTH = 160; // px

function FeedbackCard({ data }: { data: SingleFeedback }) {
  return (
    <div className="flex w-full items-center rounded-[28px] feedbackCard-gradient feedbackCard-svg-bg text-white overflow-hidden">
      {/* Profile Section - Fixed Width */}
      <div 
        className="flex flex-col justify-center items-center gap-1 py-10 px-2 flex-shrink-0"
        style={{ width: `${PROFILE_SECTION_WIDTH}px` }}
      >
        <div className="w-[80px] h-[80px] rounded-2xl overflow-hidden flex">
          {data.img ? (
            <img
              src={data.img}
              alt={data.name}
              className="object-cover w-full h-full block"
              draggable={false}
            />
          ) : (
            <div className="text-sm text-gray-300 w-full h-full flex justify-center items-center">
              No Image
            </div>
          )}
        </div>
        <div className="text-base font-bold text-center">{data.name}</div>
        <div className="text-xs text-center">{data.university}</div>
      </div>

      {/* Feedback Text Section - Flexible Width */}
      <div className="flex-1 py-10 pr-6">
        <p className="font-normal text-sm leading-relaxed">{data.feedback}</p>
      </div>
    </div>
  );
}

export default FeedbackCard;
