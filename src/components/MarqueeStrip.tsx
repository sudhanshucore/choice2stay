const MARQUEE_ITEMS = [
  "NOIDA",
  "JIM CORBETT",
  "RISHIKESH",
  "KASAULI",
  "KASOL",
  "UDAIPUR",
  "KUKAS - JAIPUR",
  "LUXURY STAYS",
  "DESTINATION WEDDINGS",
];

export function MarqueeStrip() {
  const track = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Choice2stayhotels destinations ticker"
      className="w-full overflow-hidden border-y border-[rgba(26,26,26,0.12)] bg-[#F2EDE4] py-4 select-none"
    >
      <div className="animate-marquee items-center">
        {track.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center whitespace-nowrap font-serif text-base md:text-lg tracking-[0.14em] text-[#1A1A1A]/85"
          >
            <span className="px-5 md:px-7">{item}</span>
            <span className="text-[#A68966] text-xs" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
