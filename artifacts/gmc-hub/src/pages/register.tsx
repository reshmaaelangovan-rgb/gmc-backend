import { useState } from "react";
import { useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import { GmcLogoFull } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/context/auth-context";
import { Eye, EyeOff, Loader2, Shield, Zap, TrendingUp, Lock, ArrowUpRight } from "lucide-react";

const features = [
  {
    icon: TrendingUp,
    label: "Up to 80% Fixed APY",
    sub: "Best-in-class staking returns",
    color: "text-primary",
    bg: "bg-primary/10 border-primary/20",
  },
  {
    icon: Zap,
    label: "Daily Automated Payouts",
    sub: "Returns credited every 24 hours",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10 border-cyan-400/20",
  },
  {
    icon: Shield,
    label: "Bank-Grade Security",
    sub: "End-to-end encrypted & audited",
    color: "text-green-400",
    bg: "bg-green-400/10 border-green-400/20",
  },
];

export default function Register() {
  const [, setLocation] = useLocation();
  const { register } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [terms, setTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill in all required fields.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!terms) {
      setError("You must agree to the Terms & Conditions.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await register(name, email, password, referralCode || undefined);
      setLocation("/dashboard");
    } catch (err: any) {
      setError(err?.message ?? "Registration failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex text-foreground font-sans">

      {/* ── LEFT: Graphic Branding Panel ── */}
      <div className="hidden lg:flex w-[52%] relative overflow-hidden flex-col justify-between p-12"
        style={{ background: "linear-gradient(145deg, #060b18 0%, #0a1428 50%, #091020 100%)" }}
      >
        {/* Radial glow blobs */}
        <div className="absolute top-[-80px] left-[-80px] w-[420px] h-[420px] rounded-full bg-primary/25 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-60px] right-[-60px] w-[360px] h-[360px] rounded-full bg-cyan-500/15 blur-[90px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-primary/10 blur-[80px] pointer-events-none" />

        {/* Decorative dot grid */}
        <div className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)", backgroundSize: "28px 28px" }}
        />

        {/* Floating orbs */}
        <motion.div
          animate={{ y: [-18, 18, -18], x: [-8, 8, -8] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[18%] right-[12%] w-20 h-20 rounded-full bg-primary/30 blur-[28px] pointer-events-none"
        />
        <motion.div
          animate={{ y: [14, -14, 14], x: [6, -6, 6] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[28%] left-[8%] w-28 h-28 rounded-full bg-cyan-400/20 blur-[36px] pointer-events-none"
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full">

          {/* Logo */}
          <Link href="/">
            <GmcLogoFull className="scale-125 origin-left opacity-90 hover:opacity-100 transition-opacity" />
          </Link>

          {/* Headline */}
          <div className="mt-12 mb-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/15 border border-primary/30 text-primary text-xs font-bold uppercase tracking-widest mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Live Platform
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="text-4xl xl:text-5xl font-display font-bold text-white leading-[1.15] mb-5"
            >
              Join the Future of<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-cyan-400">
                Institutional Yields.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="text-slate-400 text-base leading-relaxed max-w-sm"
            >
              Create an account to start earning up to 80% APY on your USDT. Secure, transparent, and completely automated.
            </motion.p>
          </div>

          {/* Feature pills */}
          <motion.ul
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4 }}
            className="space-y-3 mb-10"
          >
            {features.map((f, i) => (
              <motion.li
                key={f.label}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.45 + i * 0.1 }}
                className={`flex items-center gap-4 px-4 py-3.5 rounded-xl border backdrop-blur-sm ${f.bg}`}
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${f.bg} ${f.color} shrink-0`}>
                  <f.icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{f.label}</p>
                  <p className="text-slate-500 text-[11px] mt-0.5">{f.sub}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>

          {/* Live yield preview card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.75 }}
            className="rounded-2xl border border-primary/25 bg-white/[0.03] backdrop-blur-md p-5 shadow-[0_0_40px_rgba(26,111,250,0.12)] relative overflow-hidden"
          >
            {/* Top glow line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-cyan-400" />

            <div className="flex items-center justify-between mb-4">
              <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Yield Preview</p>
              <span className="flex items-center gap-1 text-[10px] font-bold text-green-400 bg-green-400/10 border border-green-400/20 px-2 py-0.5 rounded-full">
                <span className="w-1 h-1 rounded-full bg-green-400 animate-pulse" />
                Live
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Daily",   value: "+$109.59", color: "text-green-400" },
                { label: "Monthly", value: "+$3,288",  color: "text-cyan-400" },
                { label: "Annual",  value: "+$40,000", color: "text-primary"  },
              ].map(stat => (
                <div key={stat.label} className="bg-white/[0.04] border border-white/[0.06] rounded-xl px-3 py-3 text-center">
                  <p className={`text-base font-black font-display ${stat.color}`}>{stat.value}</p>
                  <p className="text-[10px] text-slate-500 font-semibold mt-0.5 uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>

            <p className="text-[10px] text-slate-600 mt-3 text-right">Based on $50,000 USDT · Fixed Plan 80% APY</p>
          </motion.div>

          {/* Security badge row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="flex items-center gap-3 mt-6"
          >
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <Lock className="w-3 h-3" />
              256-bit SSL
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <Shield className="w-3 h-3" />
              End-to-End Encrypted
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="relative z-10 mt-8 text-xs text-slate-600 font-medium">
          © {new Date().getFullYear()} GMC Investments. All rights reserved.
        </div>
      </div>

      {/* ── RIGHT: Form Panel ── */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-12 lg:px-16 xl:px-24 py-12 lg:py-0 overflow-y-auto bg-background">
        <div className="lg:hidden mb-8 mt-4">
          <Link href="/">
            <GmcLogoFull />
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-md w-full mx-auto"
        >
          <div className="mb-8">
            <h2 className="text-3xl font-display font-bold mb-2">Create Account</h2>
            <p className="text-muted-foreground">Sign up to start earning daily rewards.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm font-bold flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-destructive" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-12 bg-card border-border focus-visible:ring-primary"
                data-testid="input-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 bg-card border-border focus-visible:ring-primary"
                data-testid="input-email"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 bg-card border-border pr-12 focus-visible:ring-primary"
                  data-testid="input-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="h-12 bg-card border-border focus-visible:ring-primary"
                data-testid="input-confirm-password"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="referralCode">Referral Code <span className="text-muted-foreground font-normal">(Optional)</span></Label>
              <Input
                id="referralCode"
                type="text"
                placeholder="Enter referral code"
                value={referralCode}
                onChange={(e) => setReferralCode(e.target.value)}
                className="h-12 bg-card border-border focus-visible:ring-primary uppercase"
                data-testid="input-referral"
              />
            </div>

            <div className="flex items-start space-x-2 pt-2">
              <Checkbox
                id="terms"
                checked={terms}
                onCheckedChange={(c) => setTerms(c as boolean)}
                className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary mt-1"
                data-testid="checkbox-terms"
              />
              <Label htmlFor="terms" className="text-sm font-medium text-muted-foreground leading-snug">
                I agree to the <span className="text-primary font-bold cursor-pointer hover:underline">Terms & Conditions</span> and <span className="text-primary font-bold cursor-pointer hover:underline">Privacy Policy</span>.
              </Label>
            </div>

            <Button
              type="submit"
              className="w-full h-12 text-base font-bold bg-primary hover:bg-primary/90 text-white rounded-xl shadow-[0_0_24px_rgba(26,111,250,0.35)] transition-all mt-2 flex items-center justify-center gap-2"
              disabled={loading}
              data-testid="button-register"
            >
              {loading
                ? <Loader2 className="w-5 h-5 animate-spin" />
                : <><span>Create Account</span><ArrowUpRight className="w-4 h-4" /></>
              }
            </Button>
          </form>

          <p className="mt-8 text-center text-muted-foreground text-sm font-medium">
            Already have an account?{" "}
            <Link href="/login" className="text-primary font-bold hover:underline">
              Log In
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
