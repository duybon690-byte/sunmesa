const wrap = "mx-auto w-full max-w-[1240px] px-[30px]";

const buckets = [
  {
    years: "Years 1–3",
    title: "Now Money",
    body: "Cash and short-term Treasuries that fund your monthly paycheck. Untouched by market swings.",
    points: [
      "Auto-deposited on the 1st of each month",
      "Covers 36 months of spending",
      "Refilled annually from Bucket 2",
    ],
  },
  {
    years: "Years 4–10",
    title: "Soon Money",
    body: "High-quality bonds and dividend payers that provide stability and steady income.",
    points: [
      "Laddered bond maturities",
      "Lower volatility than stocks",
      "Rebalanced each January",
    ],
  },
  {
    years: "Years 11+",
    title: "Later Money",
    body: "A diversified growth portfolio designed to outpace inflation over your lifetime.",
    points: [
      "Global, low-cost index funds",
      "Harvested only in strong markets",
      "Positioned for heirs & legacy",
    ],
  },
];

export default function PaycheckPlan() {
  return (
    <section id="plan" className="bg-ink py-20 text-sand min-[981px]:py-[110px]">
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-10">
          <div>
            <p className="text-[13px] font-bold tracking-[0.14em] text-terra uppercase">
              Our process
            </p>
            <h2 className="cond mt-3.5 text-[clamp(46px,6vw,88px)]">
              The Sunmesa
              <br />
              Paycheck Plan
            </h2>
          </div>
          <p className="max-w-[420px] text-[#cbb9a6]">
            Your savings are divided into three time-based buckets, each with
            its own job. You always know where next month&apos;s deposit is
            coming from.
          </p>
        </div>
        <div className="mt-[60px] grid grid-cols-1 gap-5 min-[981px]:grid-cols-3">
          {buckets.map((bucket) => (
            <article
              key={bucket.title}
              className="relative rounded-3xl border-[1.5px] border-[#5b4637] px-[30px] pt-[34px] pb-[30px]"
            >
              <p className="absolute top-[-14px] left-7 rounded-[30px] bg-terra px-3.5 py-[3px] text-[13px] font-bold text-white">
                {bucket.years}
              </p>
              <h3 className="mt-2.5 mb-3.5 text-[44px] leading-[0.95] font-extrabold uppercase [font-stretch:72%]">
                {bucket.title}
              </h3>
              <p className="text-[15.5px] text-[#cbb9a6]">{bucket.body}</p>
              <ul className="mt-4 list-none text-[14.5px]">
                {bucket.points.map((point) => (
                  <li key={point} className="border-t border-[#3d2e24] py-[7px]">
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
