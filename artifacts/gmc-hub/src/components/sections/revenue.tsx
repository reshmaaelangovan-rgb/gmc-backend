import { useState } from "react";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "Spot Trading Strategy", value: 20, color: "#1a6ffa", desc: "High-frequency spot algorithms capitalizing on market inefficiencies." },
  { name: "Gold BOT Arbitrage", value: 20, color: "#F59E0B", desc: "AI-driven trading bots identifying spread opportunities in precious metals." },
  { name: "Futures Hedging", value: 10, color: "#06b6d4", desc: "Risk-mitigated leveraged positions to balance spot volatility." },
  { name: "DeFi Asset Staking", value: 50, color: "#22c55e", desc: "Secure yield generation across established decentralized protocols." },
];

export default function Revenue() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <section id="revenue" className="py-24 bg-card relative border-t border-border/50">
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          onViewportEnter={() => setIsVisible(true)}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            A Diversified Revenue Engine
          </h2>
          <p className="text-muted-foreground text-lg">
            GMC generates returns through four complementary strategies, ensuring stability even when individual markets fluctuate.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="relative h-[300px] md:h-[400px] w-full flex items-center justify-center">
            <div className="absolute inset-0 flex items-center justify-center flex-col z-10 pointer-events-none">
              <span className="text-sm text-muted-foreground uppercase tracking-wider font-bold">Allocation</span>
              <span className="text-4xl font-display font-black text-foreground">100%</span>
            </div>
            
            {isVisible && (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius="65%"
                    outerRadius="85%"
                    paddingAngle={4}
                    dataKey="value"
                    stroke="none"
                    animationBegin={0}
                    animationDuration={1500}
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--background))', borderColor: 'hsl(var(--border))', borderRadius: '12px' }}
                    itemStyle={{ color: 'hsl(var(--foreground))', fontWeight: 'bold' }}
                    formatter={(value: number) => [`${value}%`, 'Allocation']}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {data.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: 20 }}
                animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-background border border-border p-6 rounded-2xl relative overflow-hidden shadow-sm"
              >
                <div 
                  className="absolute top-0 right-0 w-2 h-full"
                  style={{ backgroundColor: item.color }} 
                />
                <div className="mb-2">
                  <span className="text-3xl font-black font-display" style={{ color: item.color }}>{item.value}%</span>
                </div>
                <h4 className="font-bold text-foreground mb-2">{item.name}</h4>
                <p className="text-sm text-muted-foreground font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}