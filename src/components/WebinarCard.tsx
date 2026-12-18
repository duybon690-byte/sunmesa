"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";

const wrap = "mx-auto w-full max-w-[1240px] px-[30px]";

export default function WebinarCard() {
  const [registered, setRegistered] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setRegistered(true);
  }

  return (
    <section id="webinar" className="pb-20 min-[981px]:pb-[110px]">
      <div className={wrap}>
        <div className="grid grid-cols-1 gap-10 overflow-hidden rounded-[32px] bg-terra text-white min-[981px]:grid-cols-[1.1fr_1fr] min-[981px]:gap-0">
          <div className="px-7 py-11 min-[981px]:px-14 min-[981px]:py-[60px]">
            <p className="text-[13px] font-bold tracking-[0.14em] text-[#ffd9c6] uppercase">
              Free live workshop
            </p>
            <h2 className="cond mt-3.5 mb-[18px] text-[clamp(40px,4.6vw,64px)]">
              Social Security: the $100,000 decision
            </h2>
            <p className="text-[#ffe7dc]">
              A 60-minute session on claiming ages, spousal and survivor
              benefits, and how your claiming date ripples into taxes and
              Medicare premiums. Bring questions.
            </p>
            <div className="mt-[26px] mb-[30px] flex flex-wrap gap-[30px] font-bold">
              <div>
                <small className="block text-[12px] font-medium tracking-[0.12em] text-[#ffd0b8] uppercase">
                  Date
                </small>
                Tue, Jan 27, 2027
              </div>
              <div>
                <small className="block text-[12px] font-medium tracking-[0.12em] text-[#ffd0b8] uppercase">
                  Time
                </small>
                10:00 a.m. MST
              </div>
              <div>
                <small className="block text-[12px] font-medium tracking-[0.12em] text-[#ffd0b8] uppercase">
                  Where
                </small>
                Online or in-office
              </div>
            </div>
            {registered ? (
              <p className="mt-2 font-bold" role="status">
                You&apos;re registered. Check your email for the calendar invite.
              </p>
            ) : (
              <form className="flex flex-wrap gap-2.5" onSubmit={onSubmit}>
                <label htmlFor="webinar-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="webinar-email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="Your email address"
                  className="min-w-[200px] flex-1 rounded-[40px] border-0 bg-white px-5 py-[15px] font-[inherit] text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                />
                <button className="btn" type="submit">
                  Save My Seat
                </button>
              </form>
            )}
          </div>
          <div className="relative min-h-[260px] min-[981px]:min-h-[420px]">
            <Image
              src="https://images.unsplash.com/photo-1473186578172-c141e6798cf4?auto=format&fit=crop&w=1200&q=80"
              alt="Two chairs on a quiet beach"
              fill
              sizes="(max-width: 980px) 100vw, 46vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
