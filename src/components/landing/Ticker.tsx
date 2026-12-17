"use client";

const items = [
  "QR Attendance",
  "Tests & Results",
  "Fee Receipts",
  "Homework",
  "Parent Updates",
  "Class Schedules",
  "Notifications",
  "Study Assistant",
];

export function Ticker() {
  const doubled = [...items, ...items];

  return (
    <div
      className="relative overflow-hidden border-y border-[var(--border)] bg-[var(--surface-2)] py-2.5"
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[var(--section-bg)] to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[var(--section-bg)] to-transparent sm:w-32" />
      <div className="animate-ticker-slide flex w-max flex-nowrap will-change-transform">
        {doubled.map((item, index) => (
          <div key={`${item}-${index}`} className="flex shrink-0 items-center gap-3 px-6">
            <span className="h-1 w-1 rounded-full bg-[#2DD4BF]/60" />
            <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--muted)] sm:text-xs">
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
