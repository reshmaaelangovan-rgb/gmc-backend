import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Hero from "@/components/sections/hero";
import Features from "@/components/sections/features";
import Assets from "@/components/sections/assets";
import HowItWorks from "@/components/sections/how-it-works";
import Plans from "@/components/sections/plans";
import Comparison from "@/components/sections/comparison";
import Incentives from "@/components/sections/incentives";
import FAQ from "@/components/sections/faq";
import Royalty from "@/components/sections/royalty";
import Revenue from "@/components/sections/revenue";
import WalletFeatures from "@/components/sections/wallet-features";
import SecurityFeatures from "@/components/sections/security-features";
import AdvancedFeatures from "@/components/sections/advanced-features";
import Calculator from "@/components/sections/calculator";
import Referral from "@/components/sections/referral";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Plans />
        <Comparison />
        <Incentives />
        <Royalty />
        <Revenue />
        <WalletFeatures />
        <SecurityFeatures />
        <AdvancedFeatures />
        <Calculator />
        <Referral />
        <Assets />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
