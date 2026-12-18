const wrap = "mx-auto w-full max-w-[1240px] px-[30px]";

export default function Problem() {
  return (
    <section className="py-20 min-[981px]:py-[110px]">
      <div className={`${wrap} grid gap-10 min-[981px]:grid-cols-2 min-[981px]:gap-20`}>
        <div>
          <p className="text-[13px] font-bold tracking-[0.14em] text-terra uppercase">
            The hard part nobody warns you about
          </p>
          <h2 className="cond mt-3.5 text-[clamp(46px,6vw,88px)]">
            Saving was simple. Spending is complicated.
          </h2>
        </div>
        <div>
          <p className="mb-[18px] text-[19px] text-mute">
            For forty years the rule was easy: put money in. Retirement flips
            it. Now you&apos;re choosing{" "}
            <strong className="font-bold text-ink">
              which account to draw from, in what order, in which tax year
            </strong>{" "}
            — while markets move and a 30-year time horizon stretches out ahead
            of you.
          </p>
          <p className="mb-[18px] text-[19px] text-mute">
            Get the sequence wrong and you can pay tens of thousands more in
            taxes, trigger Medicare surcharges, or sell investments at exactly
            the wrong time. Get it right and the same savings can last years
            longer.
          </p>
          <div className="mt-[30px] grid grid-cols-[auto_1fr] items-center gap-5 border-t-[3px] border-ink pt-5">
            <b className="text-[96px] leading-[0.85] font-extrabold text-terra [font-stretch:65%]">
              $187K
            </b>
            <span className="text-[15px] text-mute">
              Median lifetime tax savings we projected for clients who
              implemented a coordinated withdrawal and Roth conversion plan in
              2024.**
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
