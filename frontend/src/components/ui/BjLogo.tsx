interface BjLogoProps {
  size?: number;
  showWordmark?: boolean;
  darkText?: boolean;
  className?: string;
}

export function BjLogo({
  size = 40,
  showWordmark = false,
  darkText = true,
  className = "",
}: BjLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <span
        style={{ width: size, height: size }}
        className="shrink-0 overflow-hidden rounded-[11px] bg-[#F4F0E8] shadow-sm inline-flex items-center justify-center"
      >
        <img
          src="/images/favicon.jpeg"
          alt="Logo BJ Business"
          width={size}
          height={size}
          className="w-full h-full object-cover scale-[1.22]"
        />
      </span>
      {showWordmark && (
        <span
          className={`font-display text-[15px] font-semibold tracking-[-0.02em] leading-none ${
            darkText ? "text-noir" : "text-ivory"
          }`}
        >
          BJ Business
        </span>
      )}
    </span>
  );
}
