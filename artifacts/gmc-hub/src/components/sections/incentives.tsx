import { motion } from "framer-motion";
import { Network, Crown } from "lucide-react";

const incentives = [
  {
    icon: Network,
    title: "Referral Rewards",
    description:
      "Earn instant USDT bonuses for every investor you bring to GMC. No caps. No delays.",
    highlight: "Instant",
    highlightLabel: "USDT Bonus",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/20",
    glowClass: "hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]",
  },
  {
    icon: Crown,
    title: "Team Performance Royalty",
    description:
      "Build a team of serious investors and earn 1% royalty on total team volume, paid monthly directly in USDT.",
    highlight: "1%",
    highlightLabel: "Monthly Volume",
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/20",
    glowClass: "hover:border-amber-500/50 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]",
  },
];

export default function Incentives() {
  return (
    <section id="incentives" className="py-24 bg-card relative border-t border-border/50 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Earn Beyond Your Investment
          </h2>
          <p className="text-muted-foreground text-lg">
            Maximize your returns with instant bonuses and powerful networking rewards paid strictly in USDT.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {incentives.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`group relative bg-background border border-border rounded-3xl p-8 overflow-hidden transition-all duration-300 shadow-lg ${item.glowClass}`}
            >
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent ${item.color.replace("text-", "via-")} to-transparent opacity-60`} />
              
              <div className={`w-14 h-14 rounded-2xl ${item.bgColor} border ${item.borderColor} flex items-center justify-center mb-6`}>
                <item.icon className={`w-7 h-7 ${item.color}`} />
              </div>

              <div className={`inline-flex items-baseline gap-1.5 mb-4`}>
                <span className={`text-3xl font-display font-black ${item.color}`}>{item.highlight}</span>
                <span className="text-xs text-muted-foreground font-bold uppercase tracking-widest">{item.highlightLabel}</span>
              </div>

              <h3 className="text-xl font-display font-bold mb-3">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm font-medium">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}