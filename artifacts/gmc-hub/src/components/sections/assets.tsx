import { motion } from "framer-motion";
import { SiTether } from "react-icons/si";

export default function Assets() {
  return (
    <section id="assets" className="py-24 bg-card relative overflow-hidden border-y border-border/50">
      <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">USDT Staking — Stable Yield, Zero Volatility</h2>
          <p className="text-muted-foreground text-lg font-medium">Protect your principal from market swings while earning predictable, institutional returns.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto mb-16 bg-background border border-border p-8 md:p-10 rounded-3xl shadow-xl flex flex-col md:flex-row items-center gap-10"
        >
          <div className="w-32 h-32 rounded-full bg-[#26A17B]/10 flex items-center justify-center border-4 border-[#26A17B]/20 flex-shrink-0">
            <SiTether className="w-16 h-16 text-[#26A17B]" />
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-3xl font-display font-bold mb-2">Tether (USDT)</h3>
            <p className="text-muted-foreground font-medium mb-6">BEP20 Network • 1:1 USD Pegged</p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center md:justify-start">
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-1">Regular Plan</p>
                <p className="text-2xl font-black text-primary">60% APY</p>
              </div>
              <div className="hidden sm:block w-px bg-border" />
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-1">Fixed Plan</p>
                <p className="text-2xl font-black text-primary">80% APY</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}