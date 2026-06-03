import { motion } from "framer-motion";
import { ShieldCheck, KeyRound, Lock, Server, Activity, Shield } from "lucide-react";

export default function SecurityFeatures() {
  return (
    <section id="security" className="py-24 bg-card relative border-t border-border/50 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Security That Never Sleeps
          </h2>
          <p className="text-muted-foreground text-lg">
            GMC employs the same safeguards used by the world's leading digital asset custodians.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-background border border-border p-8 md:p-10 rounded-3xl relative overflow-hidden"
          >
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-8">
                <div className="w-16 h-16 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center border border-blue-500/20">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-500 text-xs font-bold border border-blue-500/20 uppercase tracking-wider">
                  Mandatory
                </span>
              </div>
              <h3 className="text-2xl font-bold font-display mb-3">Two-Factor Authentication</h3>
              <p className="text-muted-foreground font-medium leading-relaxed">
                Every account requires 2FA via Google Authenticator or Authy to log in and process withdrawals. Your account remains impenetrable even if credentials are compromised.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-background border border-border p-8 md:p-10 rounded-3xl relative overflow-hidden"
          >
            <div className="relative z-10 flex flex-col h-full">
              <div className="flex justify-between items-start mb-8">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20">
                  <KeyRound className="w-8 h-8" />
                </div>
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20 uppercase tracking-wider">
                  Mandatory
                </span>
              </div>
              <h3 className="text-2xl font-bold font-display mb-3">Withdrawal PIN</h3>
              <p className="text-muted-foreground font-medium leading-relaxed">
                A secondary, offline PIN is required specifically to authorize the movement of funds out of the ecosystem. Independent from your main password.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-border/50 pt-10"
        >
          <div className="flex flex-col items-center text-center">
            <span className="text-3xl font-black font-display text-blue-500 mb-2">0</span>
            <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Security Breaches</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="text-3xl font-black font-display text-blue-500 mb-2">100%</span>
            <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Fund Coverage</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="text-3xl font-black font-display text-blue-500 mb-2">24/7</span>
            <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Threat Monitoring</span>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="text-3xl font-black font-display text-blue-500 mb-2">AES-256</span>
            <span className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Data Encryption</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}