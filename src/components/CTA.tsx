const wrap = "mx-auto w-full max-w-[1240px] px-[30px]";

export default function CTA() {
  return (
    <section id="contact" className="bg-sand-2 py-20 text-center min-[981px]:py-[110px]">
      <div className={wrap}>
        <h2 className="cond mx-auto mb-[26px] max-w-[1000px] text-[clamp(46px,6vw,88px)]">
          Let&apos;s build your retirement paycheck.
        </h2>
        <p className="mx-auto mb-[30px] max-w-[540px] text-mute">
          Start with a free 45-minute Retirement Readiness Review at our
          Scottsdale office or by video. You&apos;ll leave with your income
          gap, your ideal claiming age and three things to do next.
        </p>
        <a className="btn btn-terra" href="tel:+14809207714">
          Call (480) 920-7714
        </a>
        <p className="mt-[22px] text-[15px]">
          7272 East Indian School Road, Suite 410 · Scottsdale, AZ 85251
        </p>
      </div>
    </section>
  );
}
