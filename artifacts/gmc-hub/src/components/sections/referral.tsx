import { useState } from "react";
import { motion } from "framer-motion";
import { Link2, Users, DollarSign, Check, Copy } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Referral() {
  const [copied, setCopied] = useState(false);
  const refLink = "https://gmchub.io/ref/GMC8924K";

  const handleCopy = () => {
    navigator.clipboard.writeText(refLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="referral" className="py-24 bg-background relative border-t border-border/50">
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
            Invite. Earn. Repeat.
          </h2>
          <p className="text-muted-foreground text-lg">
            Every investor you refer earns you instant USDT. No limits. No complex tiers.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-card border border-border p-8 rounded-3xl shadow-xl mb-8">
              <h3 className="text-xl font-bold font-display mb-4">Your Custom Invite Link</h3>
              <div className="flex gap-3">
                <Input 
                  readOnly 
                  value={refLink} 
                  className="bg-background border-border text-foreground font-medium h-12"
                />
                <Button onClick={handleCopy} className="bg-primary hover:bg-primary/90 text-white h-12 px-6">
                  {copied ? <><Check className="w-4 h-4 mr-2" /> Copied</> : <><Copy className="w-4 h-4 mr-2" /> Copy</>}
                </Button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="flex gap-5">
              <div className="w-14 h-14 rounded-2xl bg-card border border-border flex items-center justify-center flex-shrink-0 text-primary shadow-sm">
                <Link2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 font-display">Step 1: Share Your Link</h4>
                <p className="text-muted-foreground font-medium leading-relaxed">Distribute your custom URL to your network, social channels, or community groups.</p>
              </div>
            </div>
            
            <div className="flex gap-5">
              <div className="w-14 h-14 rounded-2xl bg-card border border-border flex items-center justify-center flex-shrink-0 text-primary shadow-sm">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 font-display">Step 2: Friend Deposits USDT</h4>
                <p className="text-muted-foreground font-medium leading-relaxed">When they register and allocate USDT to any staking strategy, the contract registers the action.</p>
              </div>
            </div>

            <div className="flex gap-5">
              <div className="w-14 h-14 rounded-2xl bg-card border border-border flex items-center justify-center flex-shrink-0 text-primary shadow-sm">
                <DollarSign className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2 font-display">Step 3: You Earn Instantly</h4>
                <p className="text-muted-foreground font-medium leading-relaxed">Your 10% direct bonus is deposited straight into your available wallet balance immediately.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}