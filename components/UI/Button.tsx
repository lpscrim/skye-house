export default function Button({
  children,
  onClick,
  type = "button",
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button
      className={`flex font-semibold cursor-pointer shadow hover:brightness-115 hover:shadow-lg active:translate-y-1 active:shadow-md active:scale-98 duration-150 transition-all  rounded-sm ${className}`}
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  );
}