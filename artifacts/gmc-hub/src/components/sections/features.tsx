import { motion } from "framer-motion";
import { ShieldCheck, Target, RefreshCw } from "lucide-react";
import { GmcLogo } from "@/components/ui/logo";

const features = [
  {
    title: "Zero Volatility",
    description: "USDT staking eliminates crypto price risk. Your principal is stable. Your returns are predictable.",
    icon: Target,
  },
  {
    title: "Daily Compounding",
    description: "Returns are credited to your wallet every 24 hours. Reinvest or withdraw — your choice, always.",
    icon: RefreshCw,
  },
  {
    title: "Institutional Security",
    description: "Bank-grade 2FA, cold storage reserves, and real-time monitoring protect every dollar.",
    icon: ShieldCheck,
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-background relative border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 relative">
          <div className="absolute left-1/2 -top-12 -translate-x-1/2 opacity-10">
            <GmcLogo className="w-20 h-20" />
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4 relative z-10">Built for Serious Yield Seekers</h2>
          <p className="text-muted-foreground text-lg relative z-10">Maximize your stablecoin holdings with strategies built for consistency and security.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-card-border p-8 rounded-2xl relative overflow-hidden group hover:border-primary/50 transition-colors shadow-lg"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10 group-hover:bg-primary/10 transition-colors" />
              <div className="w-12 h-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center mb-6 text-primary">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}