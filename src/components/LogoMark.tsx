import logoImg from "@/imports/kamaygawa.png";

interface LogoMarkProps {
  size?: number;
  invert?: boolean;
  className?: string;
}

export default function LogoMark({
  size = 40,
  invert = false,
  className = "",
}: LogoMarkProps) {
  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        background: "transparent",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <img
        src={logoImg}
        alt="KamayGawa"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          display: "block",
          filter: invert ? "brightness(0) invert(1)" : "none",
        }}
      />
    </div>
  );
}