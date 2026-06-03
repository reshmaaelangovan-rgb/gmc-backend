import { useState } from "react";
import { useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import { GmcLogoFull } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/context/auth-context";
import { Eye, EyeOff, Loader2, CheckCircle, Shield, Zap, TrendingUp } from "lucide-react";

export default function Login() {
  const [, setLocation] = useLocation();
  const { login } = useAuth();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      setLocation("/dashboard");
    } catch (err: any) {
      setError(err?.message ?? "Login failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex text-foreground font-sans">
      {/* Left Half - Branding */}
      <div className="hidden lg:flex w-1/2 bg-card relative overflow-hidden flex-col justify-between p-12 border-r border-border">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="relative z-10">
          <Link href="/">
            <GmcLogoFull className="scale-125 origin-left" />
          </Link>
          <h1 className="text-4xl font-display font-bold mt-12 mb-6">
            Welcome back to <br /> Institutional Yields.
          </h1>
          <p className="text-muted-foreground text-lg max-w-md mb-12">
            Securely access your dashboard to monitor your USDT staking performance, compound your earnings, and manage your portfolio.
          </p>
          
          <ul className="space-y-6">
            <li className="flex items-center gap-4 text-foreground/80">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <TrendingUp className="w-5 h-5" />
              </div>
              <span className="font-medium text-lg">Up to 80% Fixed APY</span>
            </li>
            <li className="flex items-center gap-4 text-foreground/80">
              <div className="w-10 h-10 rounded-full bg-cyan-400/10 flex items-center justify-center text-cyan-400">
                <Zap className="w-5 h-5" />
              </div>
              <span className="font-medium text-lg">Daily Automated Payouts</span>
            </li>
            <li className="flex items-center gap-4 text-foreground/80">
              <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                <Shield className="w-5 h-5" />
              </div>
              <span className="font-medium text-lg">Bank-Grade Security</span>
            </li>
          </ul>
        </div>
        
        <div className="relative z-10 text-sm text-muted-foreground font-medium">
          © {new Date().getFullYear()} GMC Investments. All rights reserved.
        </div>
      </div>

      {/* Right Half - Form */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-12 lg:px-24">
        <div className="lg:hidden mb-8">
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
            <h2 className="text-3xl font-display font-bold mb-2">Log In</h2>
            <p className="text-muted-foreground">Enter your credentials to access your account.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm font-bold flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-destructive" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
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
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <a href="#" className="text-sm font-bold text-primary hover:underline" onClick={(e) => e.preventDefault()}>
                  Forgot Password?
                </a>
              </div>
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

            <div className="flex items-center space-x-2">
              <Checkbox id="remember" className="border-border data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
              <Label htmlFor="remember" className="text-sm font-medium text-muted-foreground">Remember me for 30 days</Label>
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 text-base font-bold bg-primary hover:bg-primary/90 text-white rounded-xl shadow-[0_0_20px_rgba(26,111,250,0.3)] transition-all"
              disabled={loading}
              data-testid="button-login"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Log In to Dashboard"}
            </Button>
          </form>

          <p className="mt-8 text-center text-muted-foreground text-sm font-medium">
            Don't have an account?{" "}
            <Link href="/register" className="text-primary font-bold hover:underline">
              Register here
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}