const items = [
  "Social Security timing",
  "Roth conversions",
  "Required minimum distributions",
  "Medicare & IRMAA",
  "Pension elections",
  "Tax-smart withdrawals",
  "Long-term care",
];

function Phrase() {
  return (
    <>
      {items.map((item) => (
        <span key={item}>
          {item}
          <span className="mx-[22px] text-terra">●</span>
        </span>
      ))}
    </>
  );
}

export default function Ticker() {
  return (
    <div className="overflow-hidden bg-ink py-[18px] text-sand" aria-hidden="true">
      <div className="inline-block animate-ticker text-[20px] font-bold tracking-[0.04em] whitespace-nowrap uppercase [font-stretch:75%] motion-reduce:animate-none">
        <Phrase />
        <Phrase />
      </div>
    </div>
  );
}
