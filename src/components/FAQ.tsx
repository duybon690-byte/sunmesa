const wrap = "mx-auto w-full max-w-[1240px] px-[30px]";

const questions = [
  {
    q: "How do you get paid?",
    a: "We're a fee-only fiduciary. Most clients pay an annual fee of 0.60%–1.00% of assets we manage, with planning included. We don't sell annuities or insurance on commission.",
  },
  {
    q: "Do I need to be retired already?",
    a: "No. Our ideal time to meet is three to seven years before your target date, when decisions about Social Security, pensions and Roth conversions have the most impact.",
  },
  {
    q: "Is there a minimum?",
    a: "We typically work with households who have $750,000 or more saved for retirement. If you're below that, we'll point you to resources that fit.",
  },
  {
    q: "I split time between Arizona and another state. Can you help?",
    a: "Yes — about a third of our clients are snowbirds from Minnesota, Illinois, Washington and Canada. We plan around residency rules in both places.",
  },
];

export default function FAQ() {
  return (
    <section className="py-20 min-[981px]:py-[110px]">
      <div className={`${wrap} grid gap-10 min-[981px]:grid-cols-[1fr_1.5fr] min-[981px]:gap-[70px]`}>
        <div>
          <p className="text-[13px] font-bold tracking-[0.14em] text-terra uppercase">
            Straight answers
          </p>
          <h2 className="cond mt-3.5 text-[clamp(46px,6vw,88px)]">
            Questions retirees ask us
          </h2>
        </div>
        <dl>
          {questions.map((item) => (
            <div key={item.q} className="border-t-2 border-ink py-[22px]">
              <dt className="mb-2 text-[21px] font-bold">{item.q}</dt>
              <dd className="text-mute">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
