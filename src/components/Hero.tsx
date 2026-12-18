import Image from "next/image";

const wrap = "mx-auto w-full max-w-[1240px] px-[30px]";

export default function Hero() {
  return (
    <header className="pt-[30px]">
      <div className={wrap}>
        <p className="text-[13px] font-bold tracking-[0.14em] text-terra uppercase">
          Retirement income planning · Scottsdale, Arizona
        </p>
        <h1 className="cond mt-4 text-[clamp(64px,11.5vw,170px)] max-[560px]:text-[15vw]">
          You stopped working.
          <br />
          Your money <span className="text-terra">shouldn&apos;t.</span>
        </h1>
        <div className="mt-[34px] grid items-end gap-10 min-[981px]:grid-cols-[1fr_1.6fr]">
          <div className="pb-12">
            <p className="max-w-[400px] text-[20px] text-mute">
              We turn a lifetime of savings into a dependable monthly paycheck
              — coordinated with Social Security, Medicare and the tax bill
              most retirees never see coming.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <a className="btn btn-terra" href="#calc">
                Find Your Income Gap
              </a>
              <a className="btn" href="#contact">
                Talk to an Advisor
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="relative h-[340px] overflow-hidden rounded-t-[160px] min-[981px]:h-[480px] min-[981px]:rounded-t-[220px]">
              <Image
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=80"
                alt="Sunlit desert landscape above the Arizona mesas"
                fill
                priority
                sizes="(max-width: 980px) 100vw, 62vw"
                className="object-cover object-[center_70%]"
              />
            </div>
            <p className="absolute top-[-40px] right-2.5 flex h-[120px] w-[120px] -rotate-[10deg] items-center justify-center rounded-full bg-sand text-center text-[11px] leading-[1.25] font-bold shadow-[0_0_0_6px_var(--color-sand),0_0_0_7px_var(--color-ink)] min-[981px]:top-[60px] min-[981px]:right-auto min-[981px]:left-[-46px] min-[981px]:h-[150px] min-[981px]:w-[150px] min-[981px]:text-[13px]">
              <span>
                <b className="block text-[34px] leading-[0.9] font-extrabold text-terra [font-stretch:70%] min-[981px]:text-[44px]">
                  2,300+
                </b>
                Arizona retirees served
              </span>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
