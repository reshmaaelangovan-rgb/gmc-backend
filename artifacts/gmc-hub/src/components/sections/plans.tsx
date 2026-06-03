import { motion } from "framer-motion";
import { Check, Shield, RefreshCw, Wallet, FileText, TrendingUp } from "lucide-react";
import { useLocation } from "wouter";
import { useAuth } from "@/context/auth-context";

const plans = [
  {
    name: "Regular Plan",
    tag: "Flexible",
    tagColor: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
    accentColor: "from-blue-600/20 to-transparent",
    borderHover: "hover:border-blue-500/60",
    glowColor: "group-hover:shadow-[0_0_30px_rgba(6,182,212,0.15)]",
    apy: "60%",
    monthly: "5%",
    months: 12,
    features: [
      { icon: TrendingUp, text: "Monthly Yield: 5% in USDT" },
      { icon: RefreshCw, text: "Daily Compounding — reinvest yields automatically" },
      { icon: Wallet, text: "Daily credits to your wallet" },
      { icon: Check, text: "Withdraw yields anytime" },
      { icon: FileText, text: "Official deposit receipt" },
      { icon: Shield, text: "Min. 500 USDT to start" },
    ],
    cta: "Start Regular Plan",
    ctaStyle: "border border-primary text-primary hover:bg-primary hover:text-white",
    featured: false,
  },
  {
    name: "Fixed Plan",
    tag: "Maximum Yield",
    tagColor: "text-blue-100 bg-primary/80 border-primary/40",
    accentColor: "from-primary/25 to-transparent",
    borderHover: "hover:border-primary/80",
    glowColor: "group-hover:shadow-[0_0_30px_rgba(26,111,250,0.25)]",
    apy: "80%",
    monthly: "6.66%",
    months: 12,
    features: [
      { icon: TrendingUp, text: "Monthly Yield: 6.66% in USDT" },
      { icon: Check, text: "Stable fixed returns — no variance" },
      { icon: Wallet, text: "Daily credits to your wallet" },
      { icon: FileText, text: "Official deposit receipt" },
      { icon: Shield, text: "Min. 500 USDT to start" },
    ],
    cta: "Start Fixed Plan",
    ctaStyle: "bg-primary text-white hover:bg-primary/90",
    featured: true,
  },
];

export default function Plans() {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();

  const handlePlanClick = (planName: string) => {
    if (isAuthenticated) {
      setLocation("/dashboard");
    } else {
      setLocation("/register");
    }
  };

  return (
    <section id="plans" className="py-24 bg-background relative border-t border-border/50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 text-sm font-medium text-primary border border-primary/30 bg-primary/10 px-4 py-1.5 rounded-full mb-5">
            USDT Staking Plans
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Accelerate Your Stablecoin Growth
          </h2>
          <p className="text-muted-foreground text-lg">
            Institutional-grade yields on USDT. Choose the strategy that aligns with your financial goals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`group relative bg-card border border-card-border rounded-3xl overflow-hidden flex flex-col transition-all duration-300 ${plan.borderHover} shadow-xl ${plan.glowColor}`}
              data-testid={`card-plan-${index}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-b ${plan.accentColor} pointer-events-none`} />

              {plan.featured && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-primary to-cyan-400" />
              )}

              <div className="relative p-8 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full border mb-4 uppercase tracking-wider ${plan.tagColor}`}>
                      {plan.tag}
                    </span>
                    <h3 className="text-2xl font-display font-bold">{plan.name}</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1 font-semibold">Fixed APY</p>
                    <p className="text-4xl font-display font-black text-primary">{plan.apy}</p>
                  </div>
                </div>

                <div className="bg-background rounded-2xl p-5 mb-8 flex items-center justify-between border border-border">
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider font-semibold">Monthly</p>
                    <p className="text-xl font-bold font-display text-foreground">{plan.monthly}</p>
                  </div>
                  <div className="w-px h-10 bg-border" />
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider font-semibold">Period</p>
                    <p className="text-xl font-bold font-display text-foreground">{plan.months} Mo.</p>
                  </div>
                  <div className="w-px h-10 bg-border" />
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider font-semibold">Asset</p>
                    <p className="text-xl font-bold font-display text-green-500">USDT</p>
                  </div>
                </div>

                <ul className="space-y-4 mb-8 flex-1">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground font-medium">
                      <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <feature.icon className="w-3.5 h-3.5 text-primary" />
                      </span>
                      {feature.text}
                    </li>
                  ))}
                </ul>

                <button
                  data-testid={`button-plan-${index}`}
                  className={`w-full py-4 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer ${plan.ctaStyle}`}
                  onClick={() => handlePlanClick(plan.name)}
                >
                  {plan.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        
        <p className="text-center text-sm text-muted-foreground max-w-xl mx-auto bg-card py-3 px-6 rounded-full border border-border shadow-sm">
          <span className="text-green-500 font-semibold">Note:</span> Both plans pay out exclusively in USDT (BEP20). No crypto conversion or volatility risk.
        </p>
      </div>
    </section>
  );
}