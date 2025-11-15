type SingleFeedback = {
  img: string;
  name: string;
  university: string;
  feedback: string;
};

function FeedbackCard({ data }: { data: SingleFeedback }) {
  return (
    <div className="flex w-full items-center  px-4 py-10 gap-5 rounded-[28px] feedbackCard-gradient 
    feedbackCard-svg-bg text-white ">
      <div className="flex flex-col w-[30%] justify-center items-center gap-1 p-0">
  <div className="w-[80px] h-[80px] rounded-2xl overflow-hidden p-0 m-0 flex">
    {data.img ?
      <img
        src={data.img}
        alt={data.name}
        className="object-cover w-full h-full block"
        style={{ display: 'block', padding: 0, margin: 0, borderRadius: 0 }}
        draggable={false}
      />
      :
      <div className="text-sm text-gray-300 w-full h-full flex justify-center items-center">No Image</div>
    }
  </div>
  <div className="text-base font-bold">{data.name}</div>
  <div className="text-xs  ">{data.university}</div>
</div>

      <p className="font-normal text-sm leading-relaxed w-[65%]">{data.feedback}</p>
    </div>
  );
}

export default FeedbackCard;
