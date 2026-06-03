import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Bot, Users, CheckCircle2 } from "lucide-react";

export default function AdvancedFeatures() {
  const [activeTab, setActiveTab] = useState("bot");

  return (
    <section id="advanced" className="py-24 bg-background relative border-t border-border/50">
      <div className="container mx-auto px-4 relative">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Advanced Tools for Advanced Investors
          </h2>
          <p className="text-muted-foreground text-lg">
            Leverage algorithmic and social trading tools to optimize your returns.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Tabs defaultValue="bot" onValueChange={setActiveTab} className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="bg-card border border-border p-1 h-auto rounded-xl">
                <TabsTrigger value="bot" className="px-8 py-3 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-base font-bold">
                  <Bot className="w-4 h-4 mr-2" /> BOT Trading
                </TabsTrigger>
                <TabsTrigger value="copy" className="px-8 py-3 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-base font-bold">
                  <Users className="w-4 h-4 mr-2" /> Copy Trading
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="bg-card border border-border rounded-3xl p-8 md:p-12 shadow-xl">
              <AnimatePresence mode="wait">
                {activeTab === "bot" && (
                  <motion.div
                    key="bot"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-display font-bold mb-2">Algorithmic Precision</h3>
                      <p className="text-muted-foreground font-medium">Let GMC's AI-driven trading bots work on your behalf across gold and commodity markets.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                      {[
                        "24/7 algorithmic execution without human emotion or fatigue.",
                        "Direct integration with gold and precious metal spot markets.",
                        "Automated risk management and dynamic stop-loss implementation.",
                        "Real-time performance metrics delivered to your dashboard."
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-4 p-4 bg-background border border-border rounded-xl">
                          <CheckCircle2 className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === "copy" && (
                  <motion.div
                    key="copy"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-display font-bold mb-2">Social Portfolio Mirroring</h3>
                      <p className="text-muted-foreground font-medium">Mirror the exact moves of GMC's top-performing fund managers in real time.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                      {[
                        "Browse audited historical performance of elite fund managers.",
                        "Automatically replicate trades proportionally to your balance.",
                        "Zero-latency execution ensures you get the same entry prices.",
                        "Disconnect and regain manual control of your funds instantly."
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-4 p-4 bg-background border border-border rounded-xl">
                          <CheckCircle2 className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Tabs>
        </div>
      </div>
    </section>
  );
}