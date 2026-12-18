"use client";

import { useState } from "react";

const wrap = "mx-auto w-full max-w-[1240px] px-[30px]";

const usd = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

function estimateMessage(gap: number, rate: number) {
  if (gap === 0) {
    return "Your guaranteed income covers your spending goal. The next question is how to invest and pass on your savings efficiently.";
  }
  if (rate <= 4) {
    return "Your withdrawal rate looks sustainable by most research standards. A coordinated tax plan could make it go further.";
  }
  if (rate <= 5.5) {
    return "You\u2019re in the gray zone. Claiming strategy and withdrawal order will matter a lot.";
  }
  return "That pace may be hard to sustain for 30 years. Let\u2019s look at options together.";
}

type SliderProps = {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
};

function Slider({ id, label, min, max, step, value, onChange }: SliderProps) {
  return (
    <div className="mb-5">
      <label htmlFor={id} className="mb-1.5 flex justify-between text-[15px] font-medium">
        {label}
        <output htmlFor={id} className="font-extrabold text-terra">
          {usd(value)}
        </output>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={usd(value)}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

export default function IncomeCalculator() {
  const [spend, setSpend] = useState(8500);
  const [socialSecurity, setSocialSecurity] = useState(4200);
  const [pension, setPension] = useState(900);
  const [savings, setSavings] = useState(1250000);

  const gap = Math.max(0, spend - socialSecurity - pension);
  const rate = (gap * 12) / savings * 100;
  const message = estimateMessage(gap, rate);

  return (
    <section id="calc" className="py-20 min-[981px]:py-[110px]">
      <div className={`${wrap} grid items-start gap-10 min-[981px]:grid-cols-[1fr_1.05fr] min-[981px]:gap-[70px]`}>
        <div>
          <p className="text-[13px] font-bold tracking-[0.14em] text-terra uppercase">
            Quick estimate
          </p>
          <h2 className="cond mt-3.5 text-[clamp(46px,6vw,88px)]">
            What&apos;s your retirement income gap?
          </h2>
          <p className="mt-[18px] text-[18px] text-mute">
            Slide the numbers to match your situation. The gap is what your
            savings need to cover each month after Social Security and any
            pension. Then we&apos;ll show you how to close it.
          </p>
        </div>
        <div className="rounded-3xl bg-white p-9 shadow-[12px_12px_0_var(--color-ink)]">
          <h3 className="mb-5 text-[28px] font-extrabold uppercase [font-stretch:75%]">
            Monthly income estimate
          </h3>
          <Slider
            id="spend"
            label="Monthly spending goal"
            min={3000}
            max={20000}
            step={250}
            value={spend}
            onChange={setSpend}
          />
          <Slider
            id="ss"
            label="Social Security (household)"
            min={0}
            max={7000}
            step={100}
            value={socialSecurity}
            onChange={setSocialSecurity}
          />
          <Slider
            id="pen"
            label="Pension / other income"
            min={0}
            max={8000}
            step={100}
            value={pension}
            onChange={setPension}
          />
          <Slider
            id="sav"
            label="Retirement savings"
            min={100000}
            max={5000000}
            step={25000}
            value={savings}
            onChange={setSavings}
          />
          <div className="mt-[26px] grid grid-cols-2 gap-4 border-t-2 border-dashed border-sand-2 pt-[22px]">
            <div className="rounded-[14px] bg-sand px-[18px] py-4">
              <small className="block text-[12.5px] font-medium text-mute">
                Monthly gap from savings
              </small>
              <output
                htmlFor="spend ss pen sav"
                className="block text-[36px] leading-[1.05] font-extrabold text-terra [font-stretch:72%]"
              >
                {usd(gap)}
              </output>
            </div>
            <div className="rounded-[14px] bg-sand px-[18px] py-4">
              <small className="block text-[12.5px] font-medium text-mute">
                Annual withdrawal rate
              </small>
              <output
                htmlFor="spend ss pen sav"
                className="block text-[36px] leading-[1.05] font-extrabold [font-stretch:72%]"
              >
                {rate.toFixed(1)}%
              </output>
            </div>
          </div>
          <p className="mt-4 text-[12.5px] text-mute">{message}</p>
          <p className="mt-4 text-[12.5px] text-mute">
            Hypothetical illustration for educational purposes only. Does not
            account for taxes, inflation or investment returns and is not a
            guarantee of results.
          </p>
        </div>
      </div>
    </section>
  );
}
