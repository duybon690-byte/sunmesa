import Advisors from "@/components/Advisors";
import CTA from "@/components/CTA";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import IncomeCalculator from "@/components/IncomeCalculator";
import PaycheckPlan from "@/components/PaycheckPlan";
import Problem from "@/components/Problem";
import SiteNav from "@/components/SiteNav";
import Ticker from "@/components/Ticker";
import WebinarCard from "@/components/WebinarCard";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Ticker />
        <Problem />
        <PaycheckPlan />
        <IncomeCalculator />
        <WebinarCard />
        <Advisors />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
