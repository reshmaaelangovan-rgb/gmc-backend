import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Activity } from "lucide-react";
import { GmcLogoFull } from "@/components/ui/logo";
import { useLocation } from "wouter";
import { useAuth } from "@/context/auth-context";

export default function Hero() {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-[90vh] flex items-center bg-background">
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-400/10 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Floating orbs */}
      <motion.div 
        animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] left-[10%] w-32 h-32 bg-primary/30 rounded-full blur-[40px] pointer-events-none"
      />
      <motion.div 
        animate={{ y: [20, -20, 20], x: [10, -10, 10] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[20%] right-[10%] w-48 h-48 bg-cyan-400/20 rounded-full blur-[50px] pointer-events-none"
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          
          <div className="mb-8 opacity-20 pointer-events-none scale-150 transform">
            <GmcLogoFull className="w-24 h-24 filter grayscale contrast-200" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary/50 border border-primary/30 text-cyan-400 text-sm font-medium mb-8 backdrop-blur-sm shadow-[0_0_15px_rgba(6,182,212,0.2)]"
          >
            <Activity className="w-4 h-4" />
            <span>USDT Staking Redefined</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl font-display font-bold text-foreground leading-[1.1] mb-8 tracking-tight"
          >
            Earn 80% APY on<br/>Your USDT — Hands Free.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            GMC Investments delivers institutional-grade staking yields on USDT — stable, secure, and completely automated. No volatility. No complexity. Just returns.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full"
          >
            <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-base bg-primary hover:bg-primary/90 shadow-[0_0_30px_rgba(26,111,250,0.4)] transition-all font-semibold rounded-xl" onClick={() => setLocation(isAuthenticated ? "/dashboard" : "/register")}>
              Start Earning Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <a href="#plans">
              <Button size="lg" variant="ghost" className="w-full sm:w-auto h-14 px-8 text-base border border-border hover:bg-secondary rounded-xl">
                Explore Plans
              </Button>
            </a>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}