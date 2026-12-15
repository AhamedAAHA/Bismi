import { cn } from "@/lib/utils";

const markSizes = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
};

const titleSizes = {
  sm: "text-[14px] tracking-[0.16em]",
  md: "text-[17px] tracking-[0.16em]",
  lg: "text-[21px] tracking-[0.15em]",
};

const subtitleSizes = {
  sm: "text-[7px] tracking-[0.32em]",
  md: "text-[8px] tracking-[0.32em]",
  lg: "text-[9px] tracking-[0.32em]",
};

export default function Logo({
  size = "md",
  showText = true,
  className,
}: {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn("inline-flex select-none items-center gap-2.5 leading-none", className)}
      aria-label="Bismi College"
    >
      <svg
        viewBox="0 0 48 48"
        className={cn("shrink-0", markSizes[size])}
        role="img"
        aria-hidden="true"
      >
        <path
          d="M24 3.4 41 9.2v13.7c0 10.1-6.8 17.9-17 21.3C13.8 40.8 7 33 7 22.9V9.2L24 3.4Z"
          fill="#081326"
          stroke="#D9A441"
          strokeWidth="1.6"
        />
        <path
          d="M24 7.2 37.4 11.9v10.9c0 8.1-5.4 14.6-13.4 17.6-8-3-13.4-9.5-13.4-17.6V11.9L24 7.2Z"
          fill="none"
          stroke="#D9A441"
          strokeOpacity="0.24"
          strokeWidth="0.8"
        />
        <path
          d="M16.4 15.3v17.4"
          stroke="#F4C76A"
          strokeWidth="3.1"
          strokeLinecap="round"
        />
        <path
          d="M17.2 16.2h7.5c2.9 0 4.6 1.4 4.6 3.8 0 2.2-1.5 3.4-4.2 3.4h-7.9"
          fill="none"
          stroke="#F4C76A"
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.2 23.9h8c2.9 0 4.7 1.5 4.7 4 0 2.6-1.8 4.1-4.7 4.1h-8"
          fill="none"
          stroke="#F4C76A"
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="9.7" r="1.3" fill="#2DD4BF" />
      </svg>

      {showText && (
        <span className="flex min-w-0 flex-col justify-center gap-1">
          <span
            className={cn(
              "truncate font-sans font-extrabold uppercase leading-none text-[var(--text)]",
              titleSizes[size]
            )}
          >
            Bismi
          </span>
          <span
            className={cn(
              "truncate font-sans font-semibold uppercase leading-none text-[#D9A441]",
              subtitleSizes[size]
            )}
          >
            College
          </span>
        </span>
      )}
    </div>
  );
}
