import { useState } from "react";
import { motion } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function Calculator() {
  const [apyAmount, setApyAmount] = useState(500);
  const [apyPlan, setApyPlan] = useState("60");
  const apyMonthly = apyAmount * (Number(apyPlan) / 100) / 12;
  const apyAnnual = apyAmount * (Number(apyPlan) / 100);

  const [compAmount, setCompAmount] = useState(500);
  const [compAuto, setCompAuto] = useState(true);
  
  const [refCount, setRefCount] = useState(5);
  const [refAvg, setRefAvg] = useState(1000);
  const refBonus = refCount * refAvg * 0.1;
  const teamEarnings = refCount * refAvg * 0.01;

  return (
    <section id="calculator" className="py-24 bg-card relative border-t border-border/50">
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Calculate Your USDT Returns
          </h2>
          <p className="text-muted-foreground text-lg">
            See your projected earnings before you commit. All values in USDT.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto bg-background border border-border rounded-3xl overflow-hidden shadow-xl">
          <Tabs defaultValue="apy" className="w-full">
            <div className="bg-card border-b border-border p-3">
              <TabsList className="w-full grid grid-cols-3 bg-transparent">
                <TabsTrigger value="apy" className="data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-xl font-bold">Yield APY</TabsTrigger>
                <TabsTrigger value="compound" className="data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-xl font-bold">Compound</TabsTrigger>
                <TabsTrigger value="referral" className="data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-xl font-bold">Network</TabsTrigger>
              </TabsList>
            </div>

            <div className="p-6 md:p-10">
              <TabsContent value="apy" className="mt-0 outline-none">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div>
                      <Label className="text-sm font-bold mb-2 block uppercase tracking-wider text-muted-foreground">Staking Amount (USDT) — Min. 500</Label>
                      <Input 
                        type="number" 
                        min={500}
                        value={apyAmount} 
                        onChange={(e) => setApyAmount(Math.max(500, Number(e.target.value)))}
                        className="text-xl py-6 bg-card font-bold"
                      />
                    </div>
                    <div>
                      <Label className="text-sm font-bold mb-2 block uppercase tracking-wider text-muted-foreground">Select Strategy</Label>
                      <Select value={apyPlan} onValueChange={setApyPlan}>
                        <SelectTrigger className="bg-card py-6 text-lg font-bold">
                          <SelectValue placeholder="Select plan" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="60">Regular Plan (60% APY)</SelectItem>
                          <SelectItem value="80">Fixed Plan (80% APY)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 flex flex-col justify-center">
                    <div className="mb-6">
                      <p className="text-sm text-primary font-bold uppercase tracking-wider mb-2">Monthly Payout</p>
                      <motion.p key={apyMonthly} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-display font-black text-foreground">
                        <span className="text-muted-foreground mr-1">$</span>{apyMonthly.toFixed(2)}
                      </motion.p>
                    </div>
                    <div className="mb-6">
                      <p className="text-sm text-primary font-bold uppercase tracking-wider mb-2">Annual Payout</p>
                      <motion.p key={apyAnnual} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-display font-black text-foreground">
                        <span className="text-muted-foreground mr-1">$</span>{apyAnnual.toFixed(2)}
                      </motion.p>
                    </div>
                    <div className="pt-6 border-t border-primary/20">
                      <p className="text-sm text-muted-foreground font-bold uppercase tracking-wider mb-2">Total After 12 Months</p>
                      <motion.p key={apyAmount + apyAnnual} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-4xl font-display font-black text-primary">
                        ${(apyAmount + apyAnnual).toFixed(2)}
                      </motion.p>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="compound" className="mt-0 outline-none">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div>
                      <Label className="text-sm font-bold mb-2 block uppercase tracking-wider text-muted-foreground">Initial Deposit (USDT) — Min. 500</Label>
                      <Input 
                        type="number" 
                        min={500}
                        value={compAmount} 
                        onChange={(e) => setCompAmount(Math.max(500, Number(e.target.value)))}
                        className="text-xl py-6 bg-card font-bold"
                      />
                    </div>
                    <div className="flex items-center justify-between bg-card border border-border p-5 rounded-xl">
                      <div className="space-y-1">
                        <Label className="font-bold text-base">Daily Compounding</Label>
                        <p className="text-xs text-muted-foreground font-medium">
                          {compAuto ? "Reinvest yields every 24 hours." : "Monthly 5% compounding runs automatically."}
                        </p>
                      </div>
                      <Switch checked={compAuto} onCheckedChange={setCompAuto} />
                    </div>
                  </div>

                  <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 flex flex-col justify-center">
                    <p className="text-sm text-primary font-bold uppercase tracking-wider mb-2">Est. Value (1 Year)</p>
                    <motion.p 
                      key={compAmount + (compAuto ? "auto" : "manual")} 
                      initial={{ opacity: 0, scale: 0.9 }} 
                      animate={{ opacity: 1, scale: 1 }} 
                      className="text-5xl font-display font-black text-primary mb-4"
                    >
                      ${(compAmount * (compAuto ? 2.22 : Math.pow(1.05, 12))).toFixed(2)}
                    </motion.p>
                    <p className="text-sm text-muted-foreground font-medium">
                      {compAuto
                        ? "Fixed Plan (80% APY) with 100% daily reinvestment."
                        : "Regular Plan — monthly 5% compounding applied automatically."}
                    </p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="referral" className="mt-0 outline-none">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <div>
                      <Label className="text-sm font-bold mb-2 block uppercase tracking-wider text-muted-foreground">Active Network Size</Label>
                      <Input 
                        type="number" 
                        value={refCount} 
                        onChange={(e) => setRefCount(Number(e.target.value))}
                        className="text-xl py-6 bg-card font-bold"
                      />
                    </div>
                    <div>
                      <Label className="text-sm font-bold mb-2 block uppercase tracking-wider text-muted-foreground">Avg. Volume Per User (USDT)</Label>
                      <Input 
                        type="number" 
                        value={refAvg} 
                        onChange={(e) => setRefAvg(Number(e.target.value))}
                        className="text-xl py-6 bg-card font-bold"
                      />
                    </div>
                  </div>
                  
                  <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 flex flex-col justify-center space-y-6">
                    <div>
                      <p className="text-sm text-cyan-400 font-bold uppercase tracking-wider mb-2">Total Direct Bonuses</p>
                      <motion.p key={refBonus} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-display font-black text-foreground">
                        ${refBonus.toFixed(0)}
                      </motion.p>
                    </div>
                    <div className="pt-6 border-t border-primary/20">
                      <p className="text-sm text-amber-500 font-bold uppercase tracking-wider mb-2">Monthly Team Royalty</p>
                      <motion.p key={teamEarnings} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-display font-black text-foreground">
                        ${teamEarnings.toFixed(0)}
                      </motion.p>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </section>
  );
}