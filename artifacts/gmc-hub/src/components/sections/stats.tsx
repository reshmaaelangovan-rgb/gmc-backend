import { motion } from "framer-motion";

const stats = [
  { label: "Total USDT Staked", value: "$50M+" },
  { label: "Active Stakers", value: "2,400+" },
  { label: "Monthly Payouts", value: "$1.2M+" },
  { label: "Platform Uptime", value: "99.9%" },
];

export default function Stats() {
  return (
    <section className="py-12 bg-background border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-card border border-border p-6 rounded-2xl text-center group hover:shadow-[0_0_30px_rgba(26,111,250,0.15)] hover:border-primary/40 transition-all"
            >
              <h4 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{stat.value}</h4>
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}