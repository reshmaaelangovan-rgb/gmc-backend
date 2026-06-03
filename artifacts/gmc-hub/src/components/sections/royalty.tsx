import { motion } from "framer-motion";
import { Crown } from "lucide-react";

export default function Royalty() {
  return (
    <section id="royalty" className="py-24 bg-background relative border-t border-border/50 overflow-hidden">
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 text-sm font-bold text-amber-500 border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 rounded-full mb-5 uppercase tracking-wider">
            <Crown className="w-4 h-4" /> Prestige Level
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            The GMC Royalty Program
          </h2>
          <p className="text-muted-foreground text-lg">
            For our most committed community leaders — passive income that scales with your network.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto bg-card border border-amber-500/30 rounded-3xl p-8 md:p-12 relative shadow-[0_0_40px_rgba(245,158,11,0.1)] overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px] -z-10 pointer-events-none" />
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
            <div className="text-center md:text-left flex-1">
              <h3 className="text-6xl md:text-8xl font-display font-black text-amber-500 mb-2 drop-shadow-md">
                1%
              </h3>
              <p className="text-xl md:text-2xl font-bold text-foreground mb-4">Monthly Royalty on Total Team Volume</p>
              <p className="text-muted-foreground font-medium">Paid out directly to your USDT wallet.</p>
            </div>

            <div className="flex-1 w-full space-y-6 bg-background/50 backdrop-blur-sm p-6 rounded-2xl border border-border">
              <div className="relative">
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-bold uppercase tracking-wider text-amber-500">Qualify</span>
                  <span className="text-sm font-bold text-foreground">50K USDT</span>
                </div>
                <div className="h-3 w-full bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-amber-600 to-amber-400 w-full rounded-full" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">Minimum total team investment volume</p>
              </div>

              <div className="relative pt-4 border-t border-border/50">
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-bold uppercase tracking-wider text-green-500">Maintain</span>
                  <span className="text-sm font-bold text-foreground">20K USDT</span>
                </div>
                <div className="h-3 w-full bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-green-600 to-green-400 w-full rounded-full" />
                </div>
                <p className="text-xs text-muted-foreground mt-2">New monthly volume required to stay eligible</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}