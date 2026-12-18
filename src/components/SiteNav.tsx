const wrap = "mx-auto w-full max-w-[1240px] px-[30px]";

export default function SiteNav() {
  return (
    <nav id="top" aria-label="Primary">
      <div className={`${wrap} flex items-center justify-between py-[22px]`}>
        <a href="#top" className="flex items-center gap-2.5 no-underline">
          <span className="logo-mark" aria-hidden="true" />
          <span>
            <b className="text-[23px] leading-none font-extrabold tracking-[0.01em] uppercase [font-stretch:75%]">
              Sunmesa
            </b>
            <small className="block text-[11px] font-medium tracking-[0.2em] text-mute uppercase">
              Retirement Advisors
            </small>
          </span>
        </a>
        <div className="flex items-center gap-[26px] text-[15px] font-medium">
          <a href="#plan" className="no-underline max-[980px]:hidden">
            The Paycheck Plan
          </a>
          <a href="#calc" className="no-underline max-[980px]:hidden">
            Income Calculator
          </a>
          <a href="#webinar" className="no-underline max-[980px]:hidden">
            Free Workshop
          </a>
          <a className="btn nav-cta" href="tel:+14809207714">
            (480) 920-7714
          </a>
        </div>
      </div>
    </nav>
  );
}
