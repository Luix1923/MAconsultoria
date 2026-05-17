interface LogoMAProps {
  variant?: "color" | "white";
  className?: string;
  showText?: boolean;
}

export default function LogoMA({ variant = "color", className = "", showText = true }: LogoMAProps) {
  const primary = variant === "white" ? "#FFFFFF" : "#0D2B6E";
  const secondary = variant === "white" ? "#A9D3F2" : "#1E5FA8";
  const accent = variant === "white" ? "#D6EAF8" : "#5BA3D9";
  const bar1 = variant === "white" ? "#D6EAF8" : "#7EB8E8";
  const textSub = variant === "white" ? "#A9D3F2" : "#1E5FA8";

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg
        width="44"
        height="44"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* M letter */}
        <polyline
          points="3,38 3,10 13,24 22,10 22,38"
          fill="none"
          stroke={primary}
          strokeWidth="3.8"
          strokeLinejoin="miter"
          strokeLinecap="round"
        />

        {/* A letter */}
        <polyline
          points="22,38 32,8 42,38"
          fill="none"
          stroke={primary}
          strokeWidth="3.8"
          strokeLinejoin="miter"
          strokeLinecap="round"
        />
        {/* A crossbar */}
        <line x1="25" y1="27" x2="39" y2="27" stroke={primary} strokeWidth="3" strokeLinecap="round" />

        {/* Bar chart bars above A */}
        <rect x="26" y="15" width="3.2" height="7" rx="0.8" fill={bar1} />
        <rect x="30.5" y="11.5" width="3.2" height="10.5" rx="0.8" fill={secondary} />
        <rect x="35" y="7.5" width="3.2" height="14.5" rx="0.8" fill={primary} />

        {/* Upward arrow swoosh */}
        <path
          d="M20 35 Q29 26 40 11"
          fill="none"
          stroke={accent}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <polyline
          points="37,8 42,12 38,15"
          fill="none"
          stroke={accent}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showText && (
        <div className="leading-none">
          <span
            className="font-bold text-[17px] leading-tight block tracking-tight"
            style={{ color: primary }}
          >
            MA Assessoria
          </span>
          <span
            className="text-[11px] leading-tight block font-medium tracking-wide"
            style={{ color: textSub }}
          >
            e Consultoria LTDA
          </span>
        </div>
      )}
    </div>
  );
}
