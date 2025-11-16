import { useNavigate } from "react-router-dom";

type AcceptanceData = {
  img: string;
  title: string;
  desc: string;
  link: string;
};

function Acceptance({data}: {data: AcceptanceData}) {
    const navigate = useNavigate();
    return (
        <div className="flex p-16 acceptanceBg-image  justify-center gap-48 items-center my-4">
            <div className="flex text-black text-[1.5rem] font-medium flex-col gap-2">
            <span>{data.title}</span>
            <span className="text-[1rem] text-[#2F4DA4] underline">{data.desc}</span>
            </div>
            <button
      className="p-2 flex items-center justify-center font-bold text-base"
      style={{
        background: "#2F4DA4",
        color: "#F6F6F6",
        fontFamily: "Satoshi, Inter, Arial, sans-serif",
        boxShadow: "0 2px 10px 0 rgba(0,0,0,0.13)",
        borderRadius: "15px 0px 15px 0px",
      }}
      onClick={() => navigate(data.link)}
    >
      Contact Us
    </button>
        </div>
    );
}

export default Acceptance;