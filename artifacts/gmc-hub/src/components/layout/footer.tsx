import { Link } from "wouter";
import { SiX, SiTelegram, SiInstagram, SiYoutube } from "react-icons/si";
import { Linkedin } from "lucide-react";
import { GmcLogoFull } from "@/components/ui/logo";

export default function Footer() {
  return (
    <footer className="bg-card border-t-[2px] border-t-primary/20 pt-20 pb-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 via-primary to-cyan-400 opacity-50" />
      
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <GmcLogoFull />
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mb-8 font-medium">
              GMC Investments — Precision Yield. Perpetual Growth. We provide institutional-grade stablecoin staking for serious investors worldwide.
            </p>
            
            <div className="flex items-center gap-3">
              <a href="#" className="w-10 h-10 rounded-xl bg-background border border-border hover:border-primary hover:text-primary transition-all duration-300 flex items-center justify-center text-muted-foreground">
                <SiX className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-background border border-border hover:border-primary hover:text-primary transition-all duration-300 flex items-center justify-center text-muted-foreground">
                <SiTelegram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-background border border-border hover:border-primary hover:text-primary transition-all duration-300 flex items-center justify-center text-muted-foreground">
                <SiInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-background border border-border hover:border-primary hover:text-primary transition-all duration-300 flex items-center justify-center text-muted-foreground">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-background border border-border hover:border-primary hover:text-primary transition-all duration-300 flex items-center justify-center text-muted-foreground">
                <SiYoutube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-foreground font-display tracking-wide uppercase">Products</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary font-medium transition-colors">USDT Staking</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary font-medium transition-colors">Referral Network</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary font-medium transition-colors">Royalty Program</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary font-medium transition-colors">Yield Calculator</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-foreground font-display tracking-wide uppercase">Company</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary font-medium transition-colors">About GMC</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary font-medium transition-colors">Our Strategies</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary font-medium transition-colors">Security Protocol</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary font-medium transition-colors">Legal Terms</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-foreground font-display tracking-wide uppercase">Support</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary font-medium transition-colors">Help Center</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary font-medium transition-colors">Platform FAQ</a></li>
              <li><p className="text-sm text-muted-foreground font-medium">support@gmchub.io</p></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground font-medium text-center md:text-left">
            &copy; 2025 GMC Investments Ltd. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm font-medium text-muted-foreground">
             <a href="#" className="hover:text-primary transition-colors">Privacy</a>
             <a href="#" className="hover:text-primary transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}