import Image from "next/image";

const wrap = "mx-auto w-full max-w-[1240px] px-[30px]";

const advisors = [
  {
    name: "Greg Castellano, CFP®, RICP®",
    role: "Founder · 26 years helping Arizonans retire",
    src: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=900&q=80",
    alt: "Greg Castellano",
    sizes: "(max-width: 980px) 100vw, 42vw",
  },
  {
    name: "Dana Whitfield, CFP®",
    role: "Lead Advisor · Medicare & Social Security",
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=700&q=80",
    alt: "Dana Whitfield",
    sizes: "(max-width: 980px) 100vw, 28vw",
  },
  {
    name: "Marcus Hale, EA",
    role: "Tax Strategist · Roth & RMD planning",
    src: "https://images.unsplash.com/photo-1557862921-37829c790f19?auto=format&fit=crop&w=700&q=80",
    alt: "Marcus Hale",
    sizes: "(max-width: 980px) 100vw, 28vw",
  },
];

export default function Advisors() {
  return (
    <section className="py-20 min-[981px]:py-[110px]">
      <div className={wrap}>
        <p className="text-[13px] font-bold tracking-[0.14em] text-terra uppercase">
          Your advisors
        </p>
        <h2 className="cond mt-3.5 text-[clamp(46px,6vw,88px)]">
          Retirement specialists. That&apos;s all we do.
        </h2>
        <div className="mt-[50px] grid grid-cols-1 gap-6 min-[981px]:grid-cols-[1.3fr_1fr_1fr]">
          {advisors.map((advisor) => (
            <figure key={advisor.name} className="relative h-[440px] overflow-hidden rounded-3xl">
              <Image
                src={advisor.src}
                alt={advisor.alt}
                fill
                sizes={advisor.sizes}
                className="object-cover"
              />
              <figcaption className="absolute right-4 bottom-4 left-4 rounded-2xl bg-sand px-[18px] py-3.5">
                <b className="block text-[21px] leading-[1.1] font-extrabold uppercase [font-stretch:78%]">
                  {advisor.name}
                </b>
                <span className="text-[13.5px] text-mute">{advisor.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
