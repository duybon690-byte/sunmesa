const wrap = "mx-auto w-full max-w-[1240px] px-[30px]";

export default function Footer() {
  return (
    <footer className="bg-ink pt-[60px] pb-10 text-[13px] text-[#a8968a]">
      <div className={wrap}>
        <div className="mb-7 flex flex-wrap justify-between gap-5 border-b border-[#3d2e24] pb-7 text-[15px] text-sand">
          <strong>Sunmesa Retirement Advisors</strong>
          <span>Scottsdale · Mesa · Sun City West</span>
          <span>(480) 920-7714</span>
        </div>
        <p className="mb-2.5 max-w-[1000px]">
          Sunmesa Retirement Advisors, LLC is a registered investment adviser.
          Advisory services are offered only where Sunmesa is properly
          registered or exempt from registration. **Projected savings are based
          on internal financial planning software analyses for 312 client
          households and are hypothetical; actual results will vary and are not
          guaranteed.
        </p>
        <p className="mb-2.5 max-w-[1000px]">
          Sunmesa is not affiliated with or endorsed by the Social Security
          Administration or any government agency. Workshops are for educational
          purposes only. Investing involves risk, including possible loss of
          principal. Consult a tax professional regarding your specific
          situation.
        </p>
        <p className="max-w-[1000px]">
          © 2026 Sunmesa Retirement Advisors, LLC · Privacy · Form CRS · Form ADV
        </p>
      </div>
    </footer>
  );
}
