import { motion } from "framer-motion";
import { Wallet, Download, Upload, ShieldAlert, Activity, FileText, LockKeyhole, Eye } from "lucide-react";

const features = [
  { icon: Wallet, title: "Native USDT Integration", desc: "Deposit and withdraw exclusively in USDT over the BEP20 network for minimal fees." },
  { icon: Download, title: "Instant Deposits", desc: "Smart contracts recognize your deposit instantly on-chain, automatically updating your balance." },
  { icon: Upload, title: "Unrestricted Withdrawals", desc: "Access your yields or principal whenever you choose. Your funds are never trapped." },
  { icon: ShieldAlert, title: "Verification Layer", desc: "Large withdrawals pass through automated security checks to prevent unauthorized access." },
  { icon: Activity, title: "On-Chain Transparency", desc: "Every transaction hash is recorded, giving you verifiable proof of all account activity." },
  { icon: FileText, title: "Detailed Ledger", desc: "A comprehensive dashboard tracks every daily yield payment, bonus, and transfer." },
  { icon: LockKeyhole, title: "PDF Receipts", desc: "Generate professional documentation for your deposits for your own financial records." },
  { icon: Eye, title: "Continuous Monitoring", desc: "Our security systems scan wallet activity 24/7 to detect and block suspicious patterns." },
];

export default function WalletFeatures() {
  return (
    <section id="wallet" className="py-24 bg-background relative border-t border-border/50">
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Your Money. Your Control.
          </h2>
          <p className="text-muted-foreground text-lg">
            Every dollar in GMC is under your command — deposit, track, and withdraw with full transparency.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group bg-card rounded-2xl p-6 border border-border hover:border-primary/40 transition-colors shadow-sm"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 text-primary">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-medium">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}