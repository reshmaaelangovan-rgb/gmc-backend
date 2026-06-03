import { motion } from "framer-motion";
import { Check, X, Minus } from "lucide-react";

const rows = [
  { feature: "Annual Return",         gmc: "60–80% APY",   crypto: "−50% to +200%", gold: "~8–12%",    bonds: "~4–6%" },
  { feature: "Return Predictability", gmc: "Fixed & Guaranteed", crypto: "Highly Volatile", gold: "Moderate", bonds: "Low-Moderate" },
  { feature: "Principal Safety",      gmc: "Secured",      crypto: "High Risk",      gold: "Store of Value", bonds: "Relatively Safe" },
  { feature: "Payout Frequency",      gmc: "Daily",        crypto: "None / Variable", gold: "None",     bonds: "Quarterly/Annual" },
  { feature: "Min. Investment",        gmc: "$500 USDT",    crypto: "Varies",         gold: "High (Physical)", bonds: "Varies" },
  { feature: "Liquidity",             gmc: "Flexible",     crypto: "High",           gold: "Low-Medium", bonds: "Low" },
  { feature: "Complexity",            gmc: "None",         crypto: "Technical",      gold: "Medium",    bonds: "Medium" },
  { feature: "Currency Stability",    gmc: "USDT (Stable)", crypto: "Volatile",      gold: "Price-Based", bonds: "Fiat-Based" },
];

type Status = "good" | "bad" | "neutral";

const ratingMap: Record<string, Status> = {
  gmc: "good",
  crypto: "bad",
  gold: "neutral",
  bonds: "neutral",
};

const columnMeta = [
  { key: "gmc",    label: "GMC Staking",    sub: "USDT",        accent: "text-primary",  bg: "bg-primary/10 border-primary/40", headerBg: "bg-primary/15 dark:bg-primary/20" },
  { key: "crypto", label: "Volatile Crypto", sub: "BTC/ETH/etc", accent: "text-red-400",  bg: "bg-red-500/5  border-red-500/20",  headerBg: "bg-red-500/10" },
  { key: "gold",   label: "Gold",            sub: "Precious Metal", accent: "text-amber-400", bg: "bg-amber-500/5 border-amber-500/20", headerBg: "bg-amber-500/10" },
  { key: "bonds",  label: "Bonds",           sub: "Gov / Corporate", accent: "text-slate-400", bg: "bg-slate-500/5 border-slate-500/20", headerBg: "bg-slate-500/10" },
];

const icons: Record<Status, JSX.Element> = {
  good:    <Check className="w-4 h-4 text-green-400 shrink-0" />,
  bad:     <X     className="w-4 h-4 text-red-400   shrink-0" />,
  neutral: <Minus className="w-4 h-4 text-amber-400 shrink-0" />,
};

export default function Comparison() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-bold uppercase tracking-widest mb-4">
            Why GMC Staking
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            How We Stack Up Against<br className="hidden md:block" /> Other Investments
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-base leading-relaxed">
            See why thousands of investors are choosing USDT staking over traditional and volatile alternatives.
          </p>
        </motion.div>

        {/* ── Mobile: card per column ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:hidden">
          {columnMeta.map((col, ci) => (
            <motion.div
              key={col.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: ci * 0.1 }}
              className={`rounded-2xl border-2 overflow-hidden ${col.bg}`}
            >
              {/* Card header */}
              <div className={`px-5 py-4 ${col.headerBg} border-b border-inherit`}>
                <p className={`text-base font-bold font-display ${col.accent}`}>{col.label}</p>
                <p className="text-[11px] text-muted-foreground mt-0.5 uppercase tracking-wider font-semibold">{col.sub}</p>
              </div>
              <div className="divide-y divide-border/50">
                {rows.map(row => (
                  <div key={row.feature} className="px-5 py-3.5 flex items-start gap-2">
                    {icons[ratingMap[col.key]]}
                    <div>
                      <p className="text-[11px] text-muted-foreground font-semibold uppercase tracking-wider">{row.feature}</p>
                      <p className="text-sm font-bold text-foreground mt-0.5">{(row as any)[col.key]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Desktop: comparison table ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="hidden lg:block rounded-2xl border border-border overflow-hidden shadow-xl"
        >
          {/* Table head */}
          <div className="grid grid-cols-5 bg-card border-b border-border">
            <div className="px-6 py-5 text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-end">
              Feature
            </div>
            {columnMeta.map(col => (
              <div
                key={col.key}
                className={`px-6 py-5 border-l border-border ${col.headerBg} ${col.key === "gmc" ? "border-l-2 border-l-primary/60" : ""}`}
              >
                <p className={`font-bold font-display text-base ${col.accent}`}>{col.label}</p>
                <p className="text-[11px] text-muted-foreground mt-0.5 uppercase tracking-wider font-semibold">{col.sub}</p>
              </div>
            ))}
          </div>

          {/* Table rows */}
          {rows.map((row, ri) => (
            <div
              key={row.feature}
              className={`grid grid-cols-5 border-b border-border last:border-0 ${ri % 2 === 0 ? "bg-card" : "bg-background"}`}
            >
              <div className="px-6 py-4 text-sm font-semibold text-muted-foreground flex items-center">
                {row.feature}
              </div>
              {columnMeta.map(col => (
                <div
                  key={col.key}
                  className={`px-6 py-4 border-l border-border flex items-center gap-2 ${col.key === "gmc" ? "border-l-2 border-l-primary/40 bg-primary/5" : ""}`}
                >
                  {icons[ratingMap[col.key]]}
                  <span className={`text-sm font-bold ${col.key === "gmc" ? "text-foreground" : "text-muted-foreground"}`}>
                    {(row as any)[col.key]}
                  </span>
                </div>
              ))}
            </div>
          ))}

          {/* Bottom CTA row */}
          <div className="grid grid-cols-5 bg-card border-t-2 border-border">
            <div className="px-6 py-5" />
            {columnMeta.map(col => (
              <div
                key={col.key}
                className={`px-6 py-5 border-l border-border flex items-center ${col.key === "gmc" ? "border-l-2 border-l-primary/60 bg-primary/5" : ""}`}
              >
                {col.key === "gmc" ? (
                  <a href="/register" className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-bold shadow-[0_0_20px_rgba(26,111,250,0.35)] hover:bg-primary/90 transition-all">
                    Start Now →
                  </a>
                ) : (
                  <span className="text-xs text-muted-foreground font-semibold italic">Riskier alternative</span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Disclaimer */}
        <p className="text-center text-[11px] text-muted-foreground/60 mt-6">
          * Returns are illustrative. Gold and bond figures based on historical averages. Crypto returns are highly variable. Past performance does not guarantee future results.
        </p>

      </div>
    </section>
  );
}
