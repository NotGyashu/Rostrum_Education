import { useNavigate } from "react-router-dom";

type HeroButtonProps = {
  label: string;
  color: string; // pass Tailwind hex code or utility (e.g., '#19306b0e' or 'bg-[#3458b1]')
  link: string; // URL for the button link
};

function HeroButton({ label, color, link }: HeroButtonProps) {
    const navigate = useNavigate();
  return (
    <button
      className="p-3 flex items-center justify-center font-bold text-base"
      style={{
        background: color,
        color: "#F6F6F6",
        fontFamily: "Satoshi, Inter, Arial, sans-serif",
        boxShadow: "0 2px 10px 0 rgba(0,0,0,0.13)",
        borderRadius: "0px 20px 0px 20px",
      }}
      onClick={() => navigate(link)}
    >
      {label}
    </button>
  );
}

export default HeroButton;
