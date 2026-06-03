import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Register & Verify",
    desc: "Create your GMC account and complete identity verification in under 2 minutes."
  },
  {
    num: "02",
    title: "Deposit USDT",
    desc: "Send a minimum of 500 USDT (BEP20) to your personal wallet address. Auto-confirmed on-chain."
  },
  {
    num: "03",
    title: "Choose Your Plan",
    desc: "Select Regular (60% APY) or Fixed (80% APY) based on your goals."
  },
  {
    num: "04",
    title: "Earn Daily",
    desc: "Watch your balance grow. Withdraw anytime or let it compound."
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-card border-t border-border/50 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 [mask-image:linear-gradient(to_bottom,transparent,black,transparent)] pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">From Deposit to Earnings in Minutes</h2>
          <p className="text-muted-foreground text-lg">
            A streamlined process to get your USDT working for you instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto relative">
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-border z-0">
            <div className="h-full bg-primary/50 w-full animate-pulse" />
          </div>

          {steps.map((step, index) => (
            <motion.div 
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full bg-background border-4 border-card flex items-center justify-center mb-6 shadow-xl relative group hover:border-primary/50 transition-colors">
                <span className="text-2xl font-display font-black text-primary group-hover:scale-110 transition-transform">
                  {step.num}
                </span>
              </div>
              <h3 className="text-xl font-bold font-display mb-3">{step.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-[250px]">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}