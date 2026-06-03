import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What is the minimum investment amount?",
    a: "The minimum investment on GMC Hub is 500 USDT. This applies to both the Regular Plan (60% APY) and the Fixed Plan (80% APY). There is no maximum — you can invest any amount above 500 USDT."
  },
  {
    q: "Why do you only accept USDT for staking?",
    a: "USDT provides a stable baseline for our investment strategies. By eliminating the volatility of native crypto tokens, we can guarantee predictable yields without exposing our clients to severe market downturns."
  },
  {
    q: "How are you able to offer 60-80% APY?",
    a: "Our returns are generated through a diversified strategy including high-frequency algorithmic trading, gold spot arbitrage, futures hedging, and strategic DeFi allocation. The APY reflects the net return distributed to users."
  },
  {
    q: "Is there a lock-up period on my deposit?",
    a: "Yes, both our Regular and Fixed plans require a 12-month commitment period. However, the Regular plan allows you to withdraw your generated yields daily."
  },
  {
    q: "How does the referral bonus work?",
    a: "When someone registers via your link and makes a deposit, 10% of their deposit amount is instantly credited to your wallet in USDT. You can withdraw this immediately or reinvest it."
  },
  {
    q: "What network do you use for USDT transfers?",
    a: "We exclusively use the Binance Smart Chain (BEP20) network for USDT deposits and withdrawals to ensure fast processing times and minimal gas fees."
  },
  {
    q: "How is my account secured?",
    a: "We utilize mandatory Two-Factor Authentication (2FA) for login, a secondary PIN system for all withdrawals, and cold storage for the majority of platform reserves. We maintain AES-256 encryption across all data."
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground text-lg">Common inquiries about our USDT staking procedures.</p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-border">
              <AccordionTrigger className="text-left text-lg font-bold font-display hover:text-primary transition-colors py-6">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base font-medium pb-6">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}