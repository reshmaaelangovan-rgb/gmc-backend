import { useState, useEffect, useMemo } from "react";
import { API_BASE } from "@/lib/api";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { useTheme } from "@/context/theme-context";
import { 
  LayoutDashboard, Layers, ArrowLeftRight, Users, 
  Calculator as CalcIcon, Settings, Bell, ChevronRight, 
  TrendingUp, Wallet, Clock, ArrowDownToLine, CheckCheck, QrCode, CheckCircle, LogOut, Filter, Download, RefreshCw, Check, Sun, Moon
} from "lucide-react";
import { GmcLogoFull } from "@/components/ui/logo";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, Legend } from "recharts";
import { useAuth } from "@/context/auth-context";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";

const areaData = [
  { month: "Jan", earned: 0 },
  { month: "Feb", earned: 210 },
  { month: "Mar", earned: 425 },
  { month: "Apr", earned: 640 },
  { month: "May", earned: 860 },
  { month: "Jun", earned: 1080 },
  { month: "Jul", earned: 1300 },
  { month: "Aug", earned: 1530 },
  { month: "Sep", earned: 1760 },
  { month: "Oct", earned: 1990 },
  { month: "Nov", earned: 2220 },
  { month: "Dec", earned: 2450 },
];

const barData = [
  { month: "Jul", yield: 220, referral: 50 },
  { month: "Aug", yield: 230, referral: 0 },
  { month: "Sep", yield: 230, referral: 120 },
  { month: "Oct", yield: 230, referral: 0 },
  { month: "Nov", yield: 230, referral: 80 },
  { month: "Dec", yield: 230, referral: 320 },
];

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { user, isAuthenticated, logout, isLoading } = useAuth();
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();
  
  const [activeView, setActiveView] = useState("overview");

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      setLocation("/login");
    }
  }, [isAuthenticated, isLoading, setLocation]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground font-medium">Loading your dashboard…</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const pieData = [
    { name: "USDT Staked", value: user.staked, color: "#1a6ffa" },
    { name: "Available USDT", value: user.balance - user.staked, color: "#334155" },
  ];

  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  const navItems = [
    { id: "overview", icon: LayoutDashboard, label: "Overview" },
    { id: "staking", icon: Layers, label: "My Staking" },
    { id: "reinvest", icon: RefreshCw, label: "Reinvest" },
    { id: "transactions", icon: ArrowLeftRight, label: "Transactions" },
    { id: "referrals", icon: Users, label: "Referrals" },
    { id: "calculator", icon: CalcIcon, label: "Calculator" },
    { id: "settings", icon: Settings, label: "Settings", className: "mt-8" },
  ];

  return (
    <div className="min-h-screen bg-background flex text-foreground font-sans">
      
      {/* Sidebar */}
      <aside className="w-[240px] bg-card border-r border-border hidden md:flex flex-col h-screen sticky top-0">
        <div className="p-6 cursor-pointer" onClick={() => setActiveView("overview")}>
          <GmcLogoFull />
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${item.className || ""} ${
                activeView === item.id 
                  ? "bg-primary/10 text-primary font-bold" 
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              }`}
            >
              <item.icon className="w-5 h-5" /> {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 mt-auto border-t border-border space-y-2">
          {/* User identity card */}
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center font-bold font-display border border-blue-500/30 shrink-0">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="text-left min-w-0">
              <p className="text-sm font-bold truncate">{user.name}</p>
              <p className="text-xs text-amber-500 font-bold tracking-wider uppercase">Pro Member</p>
            </div>
          </div>
          {/* Logout button */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl border border-destructive/30 bg-destructive/5 text-destructive hover:bg-destructive/15 hover:border-destructive/60 transition-all font-semibold text-sm group"
          >
            <LogOut className="w-4 h-4 shrink-0 transition-transform group-hover:-translate-x-0.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        
        {/* Top Navbar */}
        <header className="h-20 border-b border-border bg-background flex items-center justify-between px-8 sticky top-0 z-10">
          <h1 className="text-xl font-display font-bold capitalize">
            {navItems.find(i => i.id === activeView)?.label || "Dashboard"}
          </h1>
          <div className="flex items-center gap-6">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="w-9 h-9 flex items-center justify-center rounded-xl border border-border bg-secondary hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button className="relative text-muted-foreground hover:text-foreground transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-primary rounded-full border-2 border-background" />
            </button>
            <div className="md:hidden flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center font-bold text-xs border border-blue-500/30">
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
            </div>
            <div className="hidden md:flex items-center gap-3 pl-6 border-l border-border">
              <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center font-bold text-xs border border-blue-500/30">
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
              <span className="text-sm font-bold">{user.name}</span>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto w-full">
          {activeView === "overview" && <OverviewView user={user} pieData={pieData} />}
          {activeView === "staking" && <StakingView user={user} />}
          {activeView === "reinvest" && <ReinvestView user={user} />}
          {activeView === "transactions" && <TransactionsView />}
          {activeView === "referrals" && <ReferralsView user={user} />}
          {activeView === "calculator" && <CalculatorView />}
          {activeView === "settings" && <SettingsView user={user} />}
        </div>
      </main>
    </div>
  );
}

// -----------------------------------------------------------------------------
// OVERVIEW VIEW
// -----------------------------------------------------------------------------

function OverviewView({ user, pieData }: { user: any, pieData: any[] }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="space-y-8">
      {/* Row 1: Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm hover:border-primary/40 transition-colors group">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
              <Wallet className="w-5 h-5" />
            </div>
            <span className="px-2.5 py-1 rounded-full bg-green-500/10 text-green-500 text-xs font-bold border border-green-500/20">
              +2.4%
            </span>
          </div>
          <p className="text-sm text-muted-foreground font-bold uppercase tracking-wider mb-1">Total Balance</p>
          <h3 className="text-2xl font-black font-display">${user.balance.toLocaleString()} <span className="text-sm text-muted-foreground font-medium">USDT</span></h3>
        </div>
        
        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm hover:border-primary/40 transition-colors group">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
              <Layers className="w-5 h-5" />
            </div>
          </div>
          <p className="text-sm text-muted-foreground font-bold uppercase tracking-wider mb-1">Active Stake</p>
          <h3 className="text-2xl font-black font-display">${user.staked.toLocaleString()} <span className="text-sm text-muted-foreground font-medium">USDT</span></h3>
        </div>

        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm hover:border-primary/40 transition-colors group">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-lg bg-green-500/10 text-green-500 flex items-center justify-center group-hover:scale-110 transition-transform">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <p className="text-sm text-muted-foreground font-bold uppercase tracking-wider mb-1">Total Earned</p>
          <h3 className="text-2xl font-black font-display text-green-500">${user.earned.toLocaleString()} <span className="text-sm font-medium text-muted-foreground">USDT</span></h3>
        </div>

        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm hover:border-cyan-400/40 transition-colors group">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-lg bg-cyan-400/10 text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <p className="text-sm text-muted-foreground font-bold uppercase tracking-wider mb-1">Next Payout</p>
          <h3 className="text-2xl font-black font-display text-cyan-400">14h 32m</h3>
        </div>
      </div>

      {/* Row 2: Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="bg-card border border-border p-6 rounded-2xl lg:col-span-3 shadow-sm">
          <h3 className="text-lg font-bold font-display mb-6">Earnings Over Time</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={areaData}>
                <defs>
                  <linearGradient id="colorEarned" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1a6ffa" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#1a6ffa" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#475569" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--background))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                  itemStyle={{ color: '#1a6ffa', fontWeight: 'bold' }}
                  formatter={(value: any) => [`$${value} USDT`, 'Earned']}
                />
                <Area type="monotone" dataKey="earned" stroke="#1a6ffa" strokeWidth={3} fillOpacity={1} fill="url(#colorEarned)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card border border-border p-6 rounded-2xl lg:col-span-2 shadow-sm flex flex-col">
          <h3 className="text-lg font-bold font-display mb-2">Portfolio Allocation</h3>
          <div className="flex-1 relative min-h-[250px]">
            <div className="absolute inset-0 flex items-center justify-center flex-col z-10 pointer-events-none">
              <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Total</span>
              <span className="text-2xl font-black font-display">${user.balance.toLocaleString()}</span>
            </div>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius="65%"
                  outerRadius="85%"
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--background))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                  formatter={(value: any) => [`$${value} USDT`, '']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            {pieData.map(item => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm font-medium">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// -----------------------------------------------------------------------------
// STAKING VIEW
// -----------------------------------------------------------------------------

function StakingView({ user }: { user: any }) {
  const [depositOpen, setDepositOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [depositStep, setDepositStep] = useState(1);
  const { toast } = useToast();

  const handleDepositClick = (plan: any) => {
    setSelectedPlan(plan);
    setDepositStep(1);
    setDepositOpen(true);
  };

  const PLATFORM_WALLET = "0x9986254B8aDdcf23Dce4Ae840c36b4387bdeA58C";

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(PLATFORM_WALLET);
    toast({ title: "Copied!", description: "Wallet address copied to clipboard." });
  };

  const handleDepositConfirm = () => {
    setDepositStep(3);
  };

  const handleDownloadReceipt = () => {
    const now = new Date();
    const txRef = "GMC-" + Math.random().toString(36).substring(2, 10).toUpperCase();
    const dateStr = now.toLocaleString("en-US", { dateStyle: "long", timeStyle: "medium" });

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<title>GMC Hub Deposit Receipt</title>
<style>
  body { font-family: Arial, sans-serif; background: #0a0f1e; color: #e2e8f0; margin: 0; padding: 40px; }
  .card { max-width: 520px; margin: 0 auto; background: #111827; border: 1px solid #1e293b; border-radius: 16px; padding: 40px; }
  .logo { font-size: 22px; font-weight: 900; color: #fff; letter-spacing: 2px; margin-bottom: 4px; }
  .logo span { color: #1a6ffa; font-size: 11px; display: block; letter-spacing: 3px; }
  .divider { border: none; border-top: 1px solid #1e293b; margin: 24px 0; }
  h2 { font-size: 20px; font-weight: 800; margin: 0 0 4px; }
  .badge { display: inline-block; background: rgba(34,197,94,0.15); color: #22c55e; border: 1px solid rgba(34,197,94,0.3); border-radius: 99px; font-size: 11px; font-weight: 700; padding: 3px 10px; letter-spacing: 1px; margin-bottom: 24px; }
  .row { display: flex; justify-content: space-between; margin-bottom: 14px; font-size: 14px; }
  .label { color: #64748b; font-weight: 600; text-transform: uppercase; font-size: 11px; letter-spacing: 1px; }
  .value { font-weight: 700; color: #f1f5f9; text-align: right; max-width: 280px; word-break: break-all; }
  .value.blue { color: #1a6ffa; }
  .footer { margin-top: 32px; font-size: 11px; color: #475569; text-align: center; }
</style>
</head>
<body>
<div class="card">
  <div class="logo">GMC HUB <span>INVESTMENTS</span></div>
  <hr class="divider"/>
  <h2>Deposit Receipt</h2>
  <div class="badge">⏳ PENDING CONFIRMATION</div>
  <div class="row"><span class="label">Reference ID</span><span class="value blue">${txRef}</span></div>
  <div class="row"><span class="label">Date & Time</span><span class="value">${dateStr}</span></div>
  <div class="row"><span class="label">Plan</span><span class="value">${selectedPlan?.name} — ${selectedPlan?.apy} APY</span></div>
  <div class="row"><span class="label">Network</span><span class="value">BEP20 (Binance Smart Chain)</span></div>
  <div class="row"><span class="label">Deposit Address</span><span class="value">0x9986254B8aDdcf23Dce4Ae840c36b4387bdeA58C</span></div>
  <div class="row"><span class="label">Min. Deposit</span><span class="value">500 USDT</span></div>
  <div class="row"><span class="label">Status</span><span class="value">Pending on-chain confirmation</span></div>
  <hr class="divider"/>
  <div class="footer">This receipt is auto-generated by GMC Hub Investments. Keep it for your records.<br/>Confirmation typically takes 1–3 minutes after USDT is sent.</div>
</div>
</body>
</html>`;

    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `GMC-Receipt-${txRef}.html`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "Receipt downloaded!", description: `Saved as GMC-Receipt-${txRef}.html` });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="space-y-8">
      <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
        <h3 className="text-lg font-bold font-display mb-6">Active Plans</h3>
        {user.staked > 0 ? (
          <div className="bg-background border border-border rounded-xl p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <span className="px-3 py-1 rounded bg-green-500/10 text-green-500 text-xs font-bold border border-green-500/20">Active</span>
            </div>
            <h4 className="font-bold text-primary mb-1 text-xl">Fixed Plan <span className="text-foreground text-sm font-medium ml-2">— 80% APY</span></h4>
            <p className="text-sm text-muted-foreground font-medium mb-6">Started: {user.joinDate} • Ends: Dec 31, 2025</p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-card p-4 rounded-xl border border-border/50">
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">Principal</p>
                <p className="text-xl font-bold font-display">${user.staked.toLocaleString()} USDT</p>
              </div>
              <div className="bg-card p-4 rounded-xl border border-border/50">
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">Daily Yield</p>
                <p className="text-xl font-bold font-display text-green-500">${((user.staked * 0.8) / 365).toFixed(2)} USDT</p>
              </div>
              <div className="bg-card p-4 rounded-xl border border-border/50">
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">Total Earned</p>
                <p className="text-xl font-bold font-display text-cyan-400">${user.earned.toLocaleString()} USDT</p>
              </div>
              <div className="bg-card p-4 rounded-xl border border-border/50 flex items-center justify-center">
                <Button variant="outline" className="w-full font-bold" onClick={() => handleDepositClick({ name: "Fixed Plan", apy: "80%" })}>
                  Deposit More
                </Button>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs font-bold mb-2">
                <span>Progress (12 Months)</span>
                <span>42%</span>
              </div>
              <div className="w-full bg-secondary h-2.5 rounded-full overflow-hidden">
                <div className="bg-primary h-full rounded-full" style={{ width: '42%' }} />
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 bg-background border border-border rounded-xl border-dashed">
            <Layers className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium text-muted-foreground">No active staking plans yet.</p>
          </div>
        )}
      </div>

      <div>
        <h3 className="text-lg font-bold font-display mb-6">Start a New Plan</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-card border border-border p-8 rounded-2xl shadow-sm hover:border-primary/40 transition-all">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="inline-block text-xs font-bold px-3 py-1 rounded-full border border-cyan-400/20 text-cyan-400 bg-cyan-400/10 mb-4 uppercase tracking-wider">Flexible</span>
                <h4 className="text-2xl font-bold font-display">Regular Plan</h4>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">Fixed APY</p>
                <p className="text-3xl font-black font-display text-primary">60%</p>
              </div>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3 text-sm text-muted-foreground font-medium"><Check className="w-4 h-4 text-primary" /> Daily compounding</li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground font-medium"><Check className="w-4 h-4 text-primary" /> Withdraw yields anytime</li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground font-medium"><Check className="w-4 h-4 text-primary" /> 12-month commitment</li>
            </ul>
            <Button className="w-full h-12 font-bold" variant="outline" onClick={() => handleDepositClick({ name: "Regular Plan", apy: "60%" })}>Activate Plan</Button>
          </div>
          
          <div className="bg-card border border-primary/40 p-8 rounded-2xl shadow-[0_0_20px_rgba(26,111,250,0.1)] relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-primary to-cyan-400" />
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="inline-block text-xs font-bold px-3 py-1 rounded-full border border-primary/40 text-blue-100 bg-primary/80 mb-4 uppercase tracking-wider">Maximum Yield</span>
                <h4 className="text-2xl font-bold font-display">Fixed Plan</h4>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">Fixed APY</p>
                <p className="text-3xl font-black font-display text-primary">80%</p>
              </div>
            </div>
            <ul className="space-y-3 mb-8">
              <li className="flex items-center gap-3 text-sm text-muted-foreground font-medium"><Check className="w-4 h-4 text-primary" /> Stable fixed returns</li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground font-medium"><Check className="w-4 h-4 text-primary" /> Daily credits to wallet</li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground font-medium"><Check className="w-4 h-4 text-primary" /> 12-month commitment</li>
            </ul>
            <Button className="w-full h-12 font-bold bg-primary hover:bg-primary/90 text-white" onClick={() => handleDepositClick({ name: "Fixed Plan", apy: "80%" })}>Activate Plan</Button>
          </div>
        </div>
      </div>

      <Dialog open={depositOpen} onOpenChange={setDepositOpen}>
        <DialogContent className="sm:max-w-[425px] bg-card border-border">
          {depositStep === 1 && (
            <>
              <DialogHeader>
                <DialogTitle className="text-xl font-display">Deposit USDT to Activate</DialogTitle>
                <DialogDescription>
                  You are activating the <strong className="text-foreground">{selectedPlan?.name}</strong> ({selectedPlan?.apy} APY).
                </DialogDescription>
              </DialogHeader>
              <div className="py-6 flex flex-col items-center">
                <div className="w-48 h-48 bg-background border border-border rounded-xl mb-6 flex flex-col items-center justify-center p-4">
                  <div className="w-full h-full bg-[radial-gradient(#334155_2px,transparent_2px)] [background-size:16px_16px] flex items-center justify-center rounded">
                     <QrCode className="w-12 h-12 text-primary bg-background p-2 rounded-lg shadow-sm" />
                  </div>
                </div>
                <div className="w-full space-y-4">
                  <div>
                    <Label className="text-xs text-muted-foreground uppercase tracking-wider font-bold mb-2 block">Deposit Address (BEP20)</Label>
                    <div className="flex gap-2">
                      <Input readOnly value={PLATFORM_WALLET} className="font-mono text-sm bg-background border-border" />
                      <Button variant="outline" size="icon" onClick={handleCopyAddress}>
                        <CheckCheck className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm p-3 bg-secondary rounded-lg">
                    <span className="text-muted-foreground font-medium">Network</span>
                    <span className="font-bold text-primary">BEP20 (BSC)</span>
                  </div>
                  <div className="flex justify-between text-sm p-3 bg-secondary rounded-lg">
                    <span className="text-muted-foreground font-medium">Minimum Deposit</span>
                    <span className="font-bold">500 USDT</span>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button className="w-full font-bold h-12" onClick={handleDepositConfirm}>I've sent the USDT</Button>
              </DialogFooter>
            </>
          )}
          {depositStep === 3 && (
            <div className="py-8 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-6">
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-2xl font-bold font-display mb-2">Deposit Pending</h3>
              <p className="text-muted-foreground mb-8">
                Your deposit is being confirmed on-chain. You'll receive a notification within 1–3 minutes once it's processed.
              </p>
              <div className="w-full space-y-3">
                <Button
                  data-testid="download-receipt-btn"
                  className="w-full font-bold h-12 bg-primary hover:bg-primary/90 flex items-center justify-center gap-2"
                  onClick={handleDownloadReceipt}
                >
                  <Download className="w-4 h-4" /> Download Receipt
                </Button>
                <Button className="w-full font-bold h-12" variant="outline" onClick={() => setDepositOpen(false)}>Close</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}

// -----------------------------------------------------------------------------
// TRANSACTIONS VIEW
// -----------------------------------------------------------------------------

type TxRow = {
  id: number;
  type: string;
  amount: number;
  date: string;
  status: string;
  hash: string | null;
};

const TX_TYPE_LABEL: Record<string, string> = {
  deposit: "Deposit",
  yield: "Daily Yield",
  referral: "Referral Bonus",
  withdrawal: "Withdrawal",
};

function TransactionsView() {
  const [filter, setFilter] = useState("All");
  const [txs, setTxs] = useState<TxRow[]>([]);
  const [txLoading, setTxLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetch(`${API_BASE}/api/transactions`, { credentials: "include" })
      .then((r) => r.json())
      .then((data: any[]) => {
        if (!Array.isArray(data)) return;
        setTxs(
          data.map((t) => ({
            id: t.id,
            type: TX_TYPE_LABEL[t.type] ?? t.type,
            amount: t.type === "withdrawal" ? -Math.abs(t.amount) : Number(t.amount),
            date: new Date(t.createdAt).toLocaleDateString("en-US", {
              month: "short", day: "numeric", year: "numeric",
            }),
            status: t.status === "completed" ? "Completed" : t.status === "pending" ? "Pending" : t.status,
            hash: t.txHash ?? null,
          }))
        );
      })
      .catch(() => {})
      .finally(() => setTxLoading(false));
  }, []);

  const filtered = txs.filter(tx => {
    if (filter === "All") return true;
    if (filter === "Deposits") return tx.type === "Deposit";
    if (filter === "Yields") return tx.type === "Daily Yield";
    if (filter === "Referrals") return tx.type === "Referral Bonus";
    if (filter === "Withdrawals") return tx.type === "Withdrawal";
    return true;
  });

  const getIcon = (type: string) => {
    switch (type) {
      case "Deposit": return <ArrowDownToLine className="w-4 h-4 text-foreground" />;
      case "Daily Yield": return <TrendingUp className="w-4 h-4 text-green-500" />;
      case "Referral Bonus": return <Users className="w-4 h-4 text-cyan-400" />;
      case "Withdrawal": return <ArrowDownToLine className="w-4 h-4 text-destructive rotate-180" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-card border border-border p-4 rounded-2xl shadow-sm">
        <div className="flex flex-wrap gap-2">
          {["All", "Deposits", "Yields", "Referrals", "Withdrawals"].map(f => (
            <Button 
              key={f} 
              variant={filter === f ? "default" : "outline"} 
              size="sm" 
              onClick={() => setFilter(f)}
              className={filter === f ? "bg-primary text-white" : "text-muted-foreground"}
            >
              {f}
            </Button>
          ))}
        </div>
        <Button variant="outline" size="sm" className="font-bold" onClick={() => toast({ title: "Export Started", description: "Your CSV is downloading..." })}>
          <Download className="w-4 h-4 mr-2" /> Export CSV
        </Button>
      </div>

      <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-secondary/50 text-muted-foreground uppercase text-xs font-bold tracking-wider">
              <tr>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Hash</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((tx) => (
                <tr key={tx.id} className="hover:bg-secondary/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-background border border-border flex items-center justify-center">
                        {getIcon(tx.type)}
                      </div>
                      <span className="font-bold">{tx.type}</span>
                    </div>
                  </td>
                  <td className={`px-6 py-4 font-bold font-display ${tx.amount > 0 ? "text-green-500" : "text-destructive"}`}>
                    {tx.amount > 0 ? "+" : ""}{tx.amount} USDT
                  </td>
                  <td className="px-6 py-4 text-muted-foreground font-medium">{tx.date}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${tx.status === 'Completed' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'}`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary font-mono text-xs hover:underline" onClick={() => alert("View on BscScan: " + tx.hash)}>
                      {tx.hash}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {txLoading && (
          <div className="p-8 text-center text-muted-foreground font-medium flex items-center justify-center gap-3">
            <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            Loading transactions…
          </div>
        )}
        {!txLoading && filtered.length === 0 && (
          <div className="p-8 text-center text-muted-foreground font-medium">
            No transactions found. Make your first deposit to get started.
          </div>
        )}
      </div>
    </motion.div>
  );
}

// -----------------------------------------------------------------------------
// REFERRALS VIEW
// -----------------------------------------------------------------------------

type ReferralData = {
  referralCode: string;
  totalReferrals: number;
  totalBonus: number;
  referrals: { id: number; name: string; email: string; bonus: number; status: string; joinedAt: string }[];
};

function ReferralsView({ user }: { user: any }) {
  const { toast } = useToast();
  const [refData, setRefData] = useState<ReferralData | null>(null);

  useEffect(() => {
    fetch(`${API_BASE}/api/referrals`, { credentials: "include" })
      .then((r) => r.json())
      .then((d) => setRefData(d))
      .catch(() => {});
  }, []);

  const referralCode = refData?.referralCode ?? user.referralCode;
  const refLink = `https://gmchub.io/ref/${referralCode}`;

  const copyRefLink = () => {
    navigator.clipboard.writeText(refLink);
    toast({ title: "Copied!", description: "Referral link copied to clipboard." });
  };

  const refs = refData?.referrals ?? [];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="space-y-6">
      <div className="bg-card border border-primary/30 p-6 rounded-2xl shadow-[0_0_20px_rgba(26,111,250,0.05)] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[50px] pointer-events-none" />
        <div className="relative z-10">
          <h3 className="text-xl font-bold font-display mb-2">Your Referral Link</h3>
          <p className="text-muted-foreground text-sm max-w-md">Invite friends and earn 5% of their total investment volume paid instantly to your wallet.</p>
        </div>
        <div className="relative z-10 flex w-full md:w-auto gap-2">
          <Input readOnly value={refLink} className="bg-background border-primary/40 text-primary font-bold min-w-[250px]" />
          <Button onClick={copyRefLink} className="font-bold px-6">Copy Link</Button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border p-5 rounded-2xl shadow-sm">
          <p className="text-xs text-muted-foreground font-bold uppercase mb-1">Total Referrals</p>
          <p className="text-2xl font-black font-display">{refData?.totalReferrals ?? 0}</p>
        </div>
        <div className="bg-card border border-border p-5 rounded-2xl shadow-sm">
          <p className="text-xs text-muted-foreground font-bold uppercase mb-1">Active</p>
          <p className="text-2xl font-black font-display text-primary">{refs.filter(r => r.status === "active").length}</p>
        </div>
        <div className="bg-card border border-border p-5 rounded-2xl shadow-sm">
          <p className="text-xs text-muted-foreground font-bold uppercase mb-1">Team Volume</p>
          <p className="text-2xl font-black font-display">{refs.length > 0 ? `$${refs.length} members` : "—"}</p>
        </div>
        <div className="bg-card border border-border p-5 rounded-2xl shadow-sm border-cyan-400/30">
          <p className="text-xs text-cyan-400 font-bold uppercase mb-1">Total Bonus</p>
          <p className="text-2xl font-black font-display text-cyan-400">${(refData?.totalBonus ?? 0).toFixed(2)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden lg:col-span-2">
          <div className="p-6 border-b border-border">
            <h3 className="text-lg font-bold font-display">Referred Users</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-secondary/50 text-muted-foreground uppercase text-xs font-bold tracking-wider">
                <tr>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Join Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Your Bonus</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {refs.length === 0 ? (
                  <tr><td colSpan={4} className="px-6 py-10 text-center text-muted-foreground font-medium">No referrals yet. Share your link to get started.</td></tr>
                ) : refs.map((ref) => (
                  <tr key={ref.id} className="hover:bg-secondary/30 transition-colors">
                    <td className="px-6 py-4 font-bold">{ref.name}</td>
                    <td className="px-6 py-4 text-muted-foreground">{new Date(ref.joinedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 rounded bg-green-500/10 text-green-500 text-xs font-bold border border-green-500/20 capitalize">{ref.status}</span>
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-cyan-400">+${ref.bonus.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
          <h3 className="text-lg font-bold font-display mb-6">Bonus History</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <XAxis dataKey="month" stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--background))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                  cursor={{fill: 'hsl(var(--secondary))'}}
                  formatter={(value: any) => [`$${value} USDT`, 'Bonus']}
                />
                <Bar dataKey="referral" fill="#06b6d4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// -----------------------------------------------------------------------------
// CALCULATOR VIEW
// -----------------------------------------------------------------------------

function CalculatorView() {
  const [amount, setAmount] = useState(5000);
  const [plan, setPlan] = useState<"regular" | "fixed">("fixed");
  const [compounding, setCompounding] = useState(false);
  const [showCompoundingModule, setShowCompoundingModule] = useState(true);

  useEffect(() => {
    fetch(`${API_BASE}/api/settings`)
      .then((r) => r.json())
      .then((data) => setShowCompoundingModule(data.showCompoundingModule ?? true))
      .catch(() => {});
  }, []);

  const apy       = plan === "fixed" ? 0.8 : 0.6;
  const apyPct    = plan === "fixed" ? "80%" : "60%";
  const planLabel = plan === "fixed" ? "Fixed Plan" : "Regular Plan";
  const accentColor = plan === "fixed" ? "text-primary" : "text-cyan-400";
  const glowShadow  = plan === "fixed"
    ? "shadow-[0_0_50px_rgba(26,111,250,0.18)] border-primary/30"
    : "shadow-[0_0_50px_rgba(6,182,212,0.18)] border-cyan-400/30";
  const glowBar = plan === "fixed"
    ? "bg-gradient-to-r from-transparent via-primary to-cyan-400"
    : "bg-gradient-to-r from-transparent via-cyan-400 to-primary";
  const totalGlow = plan === "fixed"
    ? "drop-shadow-[0_0_16px_rgba(26,111,250,0.7)]"
    : "drop-shadow-[0_0_16px_rgba(6,182,212,0.7)]";

  // Regular Plan: daily compounding ON → daily compound; OFF → monthly 5% compound automatically
  // Fixed Plan: simple APY (no compounding toggle)
  const useDailyCompound   = plan === "regular" && compounding;
  const useMonthlyCompound = plan === "regular" && !compounding;

  const earned  = useDailyCompound
    ? amount * (Math.pow(1 + apy / 365, 365) - 1)
    : useMonthlyCompound
      ? amount * (Math.pow(1.05, 12) - 1)   // 5% compounded monthly × 12
      : amount * apy;                         // Fixed Plan simple APY
  const daily   = useDailyCompound
    ? amount * (Math.pow(1 + apy / 365, 1) - 1)
    : useMonthlyCompound
      ? (amount * 0.05) / 30                  // approx daily from 5%/month
      : (amount * apy) / 365;
  const weekly  = useDailyCompound
    ? amount * (Math.pow(1 + apy / 365, 7) - 1)
    : useMonthlyCompound
      ? (amount * 0.05 / 30) * 7
      : daily * 7;
  const monthly = useDailyCompound
    ? amount * (Math.pow(1 + apy / 365, 30) - 1)
    : useMonthlyCompound
      ? amount * 0.05                         // exactly 5% per month
      : daily * 30;
  const total   = amount + earned;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-4"
    >
      {/* Header */}
      <div className="mb-2">
        <h2 className="text-2xl font-display font-bold">Profit Calculator</h2>
        <p className="text-muted-foreground text-sm mt-1">Select a plan, set your amount, and see real-time returns for 12 months.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

        {/* ── LEFT: Dark Input Card ── */}
        <div className="bg-[var(--surface-1)] border border-[var(--surface-border)] rounded-2xl overflow-hidden shadow-xl">

          {/* Card header */}
          <div className="px-6 py-4 border-b border-[var(--surface-border)] flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Your Investment</span>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[var(--surface-3)] border border-[var(--surface-border)] text-muted-foreground tracking-wider uppercase">
              Duration: 12 Months
            </span>
          </div>

          <div className="p-6 space-y-7">

            {/* Plan selector */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Select Plan</p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  data-testid="calc-plan-regular"
                  onClick={() => setPlan("regular")}
                  className={`py-4 px-4 rounded-xl border-2 text-left transition-all ${
                    plan === "regular"
                      ? "border-cyan-400 bg-cyan-400/10 shadow-[0_0_14px_rgba(6,182,212,0.25)]"
                      : "border-[var(--surface-border)] bg-[var(--surface-3)] hover:border-cyan-400/40"
                  }`}
                >
                  <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${plan === "regular" ? "text-cyan-400" : "text-muted-foreground"}`}>Regular</p>
                  <p className="text-2xl font-black font-display text-white">60% <span className="text-sm font-medium text-muted-foreground">APY</span></p>
                  <p className="text-[11px] text-muted-foreground mt-1">Reinvest or withdraw</p>
                </button>

                <button
                  data-testid="calc-plan-fixed"
                  onClick={() => setPlan("fixed")}
                  className={`py-4 px-4 rounded-xl border-2 text-left transition-all ${
                    plan === "fixed"
                      ? "border-primary bg-primary/10 shadow-[0_0_14px_rgba(26,111,250,0.25)]"
                      : "border-[var(--surface-border)] bg-[var(--surface-3)] hover:border-primary/40"
                  }`}
                >
                  <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${plan === "fixed" ? "text-primary" : "text-muted-foreground"}`}>Fixed</p>
                  <p className="text-2xl font-black font-display text-white">80% <span className="text-sm font-medium text-muted-foreground">APY</span></p>
                  <p className="text-[11px] text-muted-foreground mt-1">Maximum yield</p>
                </button>
              </div>
            </div>

            {/* Daily Compounding — Regular Plan only, visibility controlled by admin */}
            {plan === "regular" && showCompoundingModule && (
              <div className={`rounded-xl border-2 px-5 py-4 transition-all ${compounding ? "border-cyan-400/50 bg-cyan-400/5" : "border-[var(--surface-border)] bg-[var(--surface-3)]"}`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-sm font-bold text-foreground flex items-center gap-2">
                      <RefreshCw className={`w-4 h-4 shrink-0 ${compounding ? "text-cyan-400" : "text-muted-foreground"}`} />
                      Daily Compounding
                    </p>
                    <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">
                      {compounding
                        ? "Returns credited every 24 hours — reinvest or withdraw anytime."
                        : "Monthly 5% compounding applied automatically when daily is off."}
                    </p>
                  </div>

                  {/* Enable / Disable button */}
                  <button
                    data-testid="calc-compounding-toggle"
                    onClick={() => setCompounding(!compounding)}
                    className={`shrink-0 px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border-2 transition-all ${
                      compounding
                        ? "bg-cyan-400 border-cyan-400 text-[#0a0f1e] shadow-[0_0_12px_rgba(6,182,212,0.4)]"
                        : "bg-transparent border-[var(--surface-border)] text-muted-foreground hover:border-cyan-400/60 hover:text-cyan-400"
                    }`}
                  >
                    {compounding ? "Enabled" : "Disabled"}
                  </button>
                </div>

                <div className="mt-3 pt-3 border-t border-cyan-400/20 flex items-center gap-2">
                  <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${compounding ? "bg-cyan-400" : "bg-amber-400"}`} />
                  <p className={`text-[11px] font-bold ${compounding ? "text-cyan-400" : "text-amber-400"}`}>
                    {compounding
                      ? "Daily compound interest applied — results reflect daily reinvestment"
                      : "Monthly 5% compounding running automatically — upgrade to daily for higher returns"}
                  </p>
                </div>
              </div>
            )}

            {/* Amount display */}
            <div className="bg-[var(--surface-2)] border border-[var(--surface-border)] rounded-xl px-5 py-4 flex items-center justify-between">
              <span className="text-sm text-muted-foreground font-bold uppercase tracking-wider">Amount</span>
              <span className="text-3xl font-black font-display text-white">${amount.toLocaleString()} <span className="text-base text-muted-foreground font-medium">USDT</span></span>
            </div>

            {/* Slider */}
            <div className="space-y-2 px-1">
              <Slider
                data-testid="calc-amount-slider"
                min={500}
                max={100000}
                step={100}
                value={[amount]}
                onValueChange={([v]) => setAmount(v)}
                className="w-full"
              />
              <div className="flex justify-between text-[11px] text-muted-foreground font-semibold px-0.5">
                <span>$500</span><span>$100k</span>
              </div>
            </div>

            {/* Quick-pick chips */}
            <div className="grid grid-cols-5 gap-2">
              {[500, 1000, 5000, 10000, 50000].map(v => (
                <button
                  key={v}
                  data-testid={`calc-preset-${v}`}
                  onClick={() => setAmount(v)}
                  className={`py-2 rounded-lg text-[11px] font-bold border transition-all ${
                    amount === v
                      ? "bg-primary text-white border-primary shadow-[0_0_12px_rgba(26,111,250,0.4)]"
                      : "bg-[var(--surface-3)] border-[var(--surface-border)] text-muted-foreground hover:border-primary/50 hover:text-primary"
                  }`}
                >
                  {v >= 1000 ? "$" + v/1000 + "k" : "$" + v}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT: Glowing Results Panel ── */}
        <div className={`relative bg-[var(--surface-1)] border rounded-2xl overflow-hidden ${glowShadow}`}>
          <div className={`absolute top-0 left-0 right-0 h-[3px] ${glowBar}`} />

          <div className="px-6 py-4 border-b border-[var(--surface-border)] flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Estimated Returns</span>
            <span className={`text-xs font-bold uppercase tracking-wider ${accentColor}`}>{planLabel} · {apyPct} APY · 12 Mo.</span>
          </div>

          <div className="p-6 space-y-3">
            {[
              { label: "Daily Yield",   value: `+$${daily.toFixed(2)}`,   sub: "USDT / day" },
              { label: "Weekly Yield",  value: `+$${weekly.toFixed(2)}`,  sub: "USDT / week" },
              { label: "Monthly Yield", value: `+$${monthly.toFixed(2)}`, sub: "USDT / month" },
              { label: "Total Earned",  value: `+$${earned.toLocaleString(undefined, {maximumFractionDigits:2})}`, sub: "yield after 12 months" },
            ].map(row => (
              <div key={row.label} className="flex items-center justify-between bg-[var(--surface-2)] border border-[var(--surface-border)] rounded-xl px-5 py-3.5 hover:border-primary/20 transition-colors">
                <div>
                  <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">{row.label}</p>
                  <p className="text-[11px] text-muted-foreground/60 mt-0.5">{row.sub}</p>
                </div>
                <p className={`text-xl font-black font-display text-green-400`}>{row.value}</p>
              </div>
            ))}

            {/* Hero total */}
            <div className="mt-2 rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-cyan-500/10 border border-primary/40 px-6 py-5 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Total Payout</p>
                <p className="text-[11px] text-muted-foreground/70 mt-1">Principal + all yield</p>
              </div>
              <div className="text-right">
                <p className={`text-4xl font-black font-display ${accentColor} ${totalGlow}`}>
                  ${total.toLocaleString(undefined, {maximumFractionDigits: 2})}
                </p>
                <p className="text-xs text-muted-foreground mt-1">after 12 months</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// -----------------------------------------------------------------------------
// APPEARANCE CARD (used inside SettingsView)
// -----------------------------------------------------------------------------

function AppearanceCard() {
  const { theme, setTheme } = useTheme();
  return (
    <div className="bg-card border border-border p-6 md:p-8 rounded-2xl shadow-sm">
      <h3 className="text-xl font-bold font-display mb-6">Appearance</h3>
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => setTheme("light")}
          className={`flex flex-col items-center gap-3 p-5 rounded-xl border-2 transition-all ${
            theme === "light"
              ? "border-primary bg-primary/5 shadow-[0_0_14px_rgba(26,111,250,0.15)]"
              : "border-border bg-background hover:border-primary/40"
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-sm">
            <Sun className="w-6 h-6 text-amber-500" />
          </div>
          <div className="text-center">
            <p className={`text-sm font-bold ${theme === "light" ? "text-primary" : "text-foreground"}`}>Light</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">Clean & bright</p>
          </div>
          {theme === "light" && <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Active</span>}
        </button>

        <button
          onClick={() => setTheme("dark")}
          className={`flex flex-col items-center gap-3 p-5 rounded-xl border-2 transition-all ${
            theme === "dark"
              ? "border-primary bg-primary/5 shadow-[0_0_14px_rgba(26,111,250,0.15)]"
              : "border-border bg-background hover:border-primary/40"
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-[#0a0f1e] border border-[#1e2d45] flex items-center justify-center shadow-sm">
            <Moon className="w-6 h-6 text-blue-400" />
          </div>
          <div className="text-center">
            <p className={`text-sm font-bold ${theme === "dark" ? "text-primary" : "text-foreground"}`}>Dark</p>
            <p className="text-[11px] text-muted-foreground mt-0.5">Easy on the eyes</p>
          </div>
          {theme === "dark" && <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Active</span>}
        </button>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// SETTINGS VIEW
// -----------------------------------------------------------------------------

function SettingsView({ user }: { user: any }) {
  const { toast } = useToast();
  const { refreshUser } = useAuth();
  const [name, setName] = useState(user.name);
  const [toggles, setToggles] = useState({
    yields: true,
    refs: true,
    deposits: true,
    weekly: true
  });
  const [pinOpen, setPinOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawAddress, setWithdrawAddress] = useState(user.walletAddress ?? "");
  const [withdrawLoading, setWithdrawLoading] = useState(false);
  const [walletConnecting, setWalletConnecting] = useState(false);
  const [connectedWallet, setConnectedWallet] = useState<string | null>(user.walletAddress ?? null);

  const handleSaveProfile = () => {
    toast({ title: "Success", description: "Profile updated successfully." });
  };

  const handleToggle = (key: keyof typeof toggles) => {
    const newVal = !toggles[key];
    setToggles({...toggles, [key]: newVal});
    toast({ title: "Settings Updated", description: `Notification setting turned ${newVal ? 'on' : 'off'}.` });
  };

  const handle2fa = (val: boolean) => {
    toast({ title: "Security Updated", description: `2FA is now ${val ? 'enabled' : 'disabled'}.` });
  };

  const handleConnectWallet = async () => {
    if (!(window as any).ethereum) {
      toast({ title: "MetaMask not found", description: "Please install the MetaMask browser extension.", variant: "destructive" });
      return;
    }
    setWalletConnecting(true);
    try {
      const accounts: string[] = await (window as any).ethereum.request({ method: "eth_requestAccounts" });
      const address = accounts[0];
      const res = await fetch(`${API_BASE}/api/auth/wallet`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ walletAddress: address }),
      });
      if (!res.ok) throw new Error("Failed to save wallet");
      setConnectedWallet(address);
      setWithdrawAddress(address);
      await refreshUser();
      toast({ title: "Wallet Connected", description: `${address.slice(0, 6)}...${address.slice(-4)} linked to your account.` });
    } catch (err: any) {
      toast({ title: "Connection Failed", description: err.message ?? "Could not connect wallet.", variant: "destructive" });
    } finally {
      setWalletConnecting(false);
    }
  };

  const handleWithdraw = async () => {
    const amount = parseFloat(withdrawAmount);
    if (!amount || amount <= 0) {
      toast({ title: "Invalid amount", variant: "destructive" });
      return;
    }
    if (!withdrawAddress || !/^0x[a-fA-F0-9]{40}$/.test(withdrawAddress)) {
      toast({ title: "Invalid wallet address", description: "Enter a valid BSC wallet address.", variant: "destructive" });
      return;
    }
    setWithdrawLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/transactions/withdraw`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, walletAddress: withdrawAddress }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Withdrawal failed");
      setWithdrawOpen(false);
      setWithdrawAmount("");
      toast({ title: "Withdrawal Requested", description: `$${amount} USDT withdrawal submitted. Admin will process it shortly.` });
    } catch (err: any) {
      toast({ title: "Withdrawal Failed", description: err.message, variant: "destructive" });
    } finally {
      setWithdrawLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="space-y-8 max-w-3xl">
      
      <div className="bg-card border border-border p-6 md:p-8 rounded-2xl shadow-sm">
        <h3 className="text-xl font-bold font-display mb-6">Profile Settings</h3>
        <div className="space-y-5">
          <div className="space-y-2">
            <Label>Full Name</Label>
            <Input value={name} onChange={e => setName(e.target.value)} className="h-12 bg-background" />
          </div>
          <div className="space-y-2">
            <Label>Email Address</Label>
            <Input readOnly value={user.email} className="h-12 bg-secondary text-muted-foreground border-border" />
          </div>
          <div className="space-y-2">
            <Label>Join Date</Label>
            <Input readOnly value={user.joinDate} className="h-12 bg-secondary text-muted-foreground border-border" />
          </div>
          <Button onClick={handleSaveProfile} className="font-bold">Save Changes</Button>
        </div>
      </div>

      {/* Wallet Connect + Withdraw */}
      <div className="bg-card border border-border p-6 md:p-8 rounded-2xl shadow-sm">
        <h3 className="text-xl font-bold font-display mb-2">BSC Wallet</h3>
        <p className="text-sm text-muted-foreground mb-6">Connect your MetaMask wallet to enable USDT withdrawals on BEP20.</p>
        {connectedWallet ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-green-500">Wallet Connected</p>
                <p className="text-xs text-muted-foreground font-mono truncate">{connectedWallet}</p>
              </div>
              <Button variant="outline" size="sm" onClick={handleConnectWallet} disabled={walletConnecting} className="shrink-0 text-xs">
                Change
              </Button>
            </div>
            <Button className="w-full h-12 font-bold bg-primary hover:bg-primary/90" onClick={() => { setWithdrawAddress(connectedWallet); setWithdrawOpen(true); }}>
              <Wallet className="w-4 h-4 mr-2" /> Withdraw USDT
            </Button>
          </div>
        ) : (
          <Button className="w-full h-12 font-bold" onClick={handleConnectWallet} disabled={walletConnecting}>
            {walletConnecting ? "Connecting…" : "Connect MetaMask"}
          </Button>
        )}
      </div>

      <div className="bg-card border border-border p-6 md:p-8 rounded-2xl shadow-sm">
        <h3 className="text-xl font-bold font-display mb-6">Security</h3>
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-6 border-b border-border">
            <div>
              <p className="font-bold text-lg mb-1">Two-Factor Authentication</p>
              <p className="text-sm text-muted-foreground">Add an extra layer of security to your account.</p>
            </div>
            <Switch onCheckedChange={handle2fa} />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-lg mb-1">Security PIN</p>
              <p className="text-sm text-muted-foreground">Required for withdrawals and settings changes.</p>
            </div>
            <Button variant="outline" onClick={() => setPinOpen(true)}>Set PIN</Button>
          </div>
        </div>
      </div>

      <AppearanceCard />

      {/* Withdraw Dialog */}
      <Dialog open={withdrawOpen} onOpenChange={setWithdrawOpen}>
        <DialogContent className="sm:max-w-[400px] bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-xl font-display">Withdraw USDT</DialogTitle>
            <DialogDescription>Funds will be sent to your BSC wallet on approval.</DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-4">
            <div className="space-y-2">
              <Label>Amount (USDT)</Label>
              <Input
                type="number"
                min={10}
                placeholder="Minimum 10 USDT"
                value={withdrawAmount}
                onChange={e => setWithdrawAmount(e.target.value)}
                className="h-12 bg-background"
              />
              <p className="text-xs text-muted-foreground">Available earnings: <span className="font-bold text-green-500">${user.earned.toLocaleString()} USDT</span></p>
            </div>
            <div className="space-y-2">
              <Label>Receiving Wallet (BEP20)</Label>
              <Input
                placeholder="0x..."
                value={withdrawAddress}
                onChange={e => setWithdrawAddress(e.target.value)}
                className="h-12 bg-background font-mono text-sm"
              />
            </div>
            <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-xl text-xs text-yellow-400">
              Withdrawals are processed manually within 24 hours. Ensure your address is correct — transactions are irreversible.
            </div>
          </div>
          <DialogFooter className="gap-2">
            <DialogClose asChild>
              <Button variant="outline" className="flex-1">Cancel</Button>
            </DialogClose>
            <Button className="flex-1 font-bold bg-primary" onClick={handleWithdraw} disabled={withdrawLoading}>
              {withdrawLoading ? "Submitting…" : "Submit Request"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="bg-card border border-border p-6 md:p-8 rounded-2xl shadow-sm">
        <h3 className="text-xl font-bold font-display mb-6">Notifications</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-background border border-border rounded-xl">
            <div className="font-bold">Daily Yield Alerts</div>
            <Switch checked={toggles.yields} onCheckedChange={() => handleToggle('yields')} />
          </div>
          <div className="flex items-center justify-between p-4 bg-background border border-border rounded-xl">
            <div className="font-bold">Referral Notifications</div>
            <Switch checked={toggles.refs} onCheckedChange={() => handleToggle('refs')} />
          </div>
          <div className="flex items-center justify-between p-4 bg-background border border-border rounded-xl">
            <div className="font-bold">Deposit Confirmations</div>
            <Switch checked={toggles.deposits} onCheckedChange={() => handleToggle('deposits')} />
          </div>
          <div className="flex items-center justify-between p-4 bg-background border border-border rounded-xl">
            <div className="font-bold">Weekly Summary Email</div>
            <Switch checked={toggles.weekly} onCheckedChange={() => handleToggle('weekly')} />
          </div>
        </div>
      </div>

      <Dialog open={pinOpen} onOpenChange={setPinOpen}>
        <DialogContent className="sm:max-w-[350px] bg-card border-border">
          <DialogHeader>
            <DialogTitle>Set Security PIN</DialogTitle>
            <DialogDescription>Enter a 4-digit PIN to secure your withdrawals.</DialogDescription>
          </DialogHeader>
          <div className="py-6 flex justify-center gap-4">
            {[1,2,3,4].map(i => (
              <Input key={i} type="password" maxLength={1} className="w-14 h-14 text-center text-2xl font-bold" />
            ))}
          </div>
          <DialogFooter>
            <Button className="w-full font-bold" onClick={() => { setPinOpen(false); toast({ title: "PIN Set", description: "Security PIN has been updated." }); }}>Save PIN</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   REINVEST VIEW
───────────────────────────────────────────── */
const mockReinvestHistory = [
  { id: 1, date: "May 25, 2026", amount: 500, newTotal: 10500, dailyYield: 23.01, status: "Confirmed" },
  { id: 2, date: "Apr 30, 2026", amount: 300, newTotal: 10000, dailyYield: 21.92, status: "Confirmed" },
  { id: 3, date: "Mar 31, 2026", amount: 450, newTotal: 9700,  dailyYield: 21.26, status: "Confirmed" },
  { id: 4, date: "Feb 28, 2026", amount: 200, newTotal: 9250,  dailyYield: 20.27, status: "Confirmed" },
  { id: 5, date: "Jan 31, 2026", amount: 350, newTotal: 9050,  dailyYield: 19.83, status: "Confirmed" },
];

function ReinvestView({ user }: { user: { earned: number; staked: number } }) {
  const { toast } = useToast();
  const availableEarnings = user.earned;
  const [amount, setAmount] = useState(Math.floor(availableEarnings / 2));
  const [history, setHistory] = useState(mockReinvestHistory);
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const newStakedTotal = user.staked + amount;
  const newDailyYield = (newStakedTotal * 0.80) / 365;

  const handleReinvest = () => {
    if (amount <= 0) {
      toast({ title: "Invalid amount", description: "Enter an amount greater than 0 USDT.", variant: "destructive" });
      return;
    }
    if (amount > availableEarnings) {
      toast({ title: "Insufficient balance", description: "Amount exceeds your available earnings.", variant: "destructive" });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setConfirmed(true);
      const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
      setHistory(prev => [
        { id: Date.now(), date: today, amount, newTotal: newStakedTotal, dailyYield: parseFloat(newDailyYield.toFixed(2)), status: "Confirmed" },
        ...prev,
      ]);
      toast({ title: "Reinvest Successful!", description: `$${amount.toLocaleString()} USDT has been added to your active stake.` });
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h2 className="text-2xl font-display font-bold mb-1">Reinvest Earnings</h2>
        <p className="text-muted-foreground text-sm font-medium">Compound your daily yield back into your active stake to grow your returns faster.</p>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-card border border-border rounded-2xl p-6">
          <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider mb-2">Available to Reinvest</p>
          <p className="text-3xl font-black font-display text-green-500">${availableEarnings.toLocaleString()} <span className="text-sm font-medium text-muted-foreground">USDT</span></p>
        </div>
        <div className="bg-card border border-border rounded-2xl p-6">
          <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider mb-2">Current Stake</p>
          <p className="text-3xl font-black font-display">${user.staked.toLocaleString()} <span className="text-sm font-medium text-muted-foreground">USDT</span></p>
        </div>
        <div className="bg-card border border-border rounded-2xl p-6">
          <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider mb-2">Total Reinvested (All Time)</p>
          <p className="text-3xl font-black font-display text-cyan-400">$1,800 <span className="text-sm font-medium text-muted-foreground">USDT</span></p>
        </div>
      </div>

      {/* Reinvest Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Input side */}
        <div className="bg-card border border-border rounded-2xl p-8 space-y-6">
          <h3 className="text-lg font-bold font-display flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-primary" /> Reinvest Amount
          </h3>

          <div>
            <Label className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3 block">
              Amount (USDT)
            </Label>
            <Input
              data-testid="reinvest-amount-input"
              type="number"
              min={1}
              max={availableEarnings}
              value={amount}
              onChange={e => { setAmount(Number(e.target.value)); setConfirmed(false); }}
              className="text-xl font-bold h-14 bg-background border-border"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-muted-foreground mb-3">
              <span>$0</span>
              <span>${availableEarnings.toLocaleString()} max</span>
            </div>
            <Slider
              data-testid="reinvest-slider"
              min={0}
              max={availableEarnings}
              step={10}
              value={[amount]}
              onValueChange={([v]) => { setAmount(v); setConfirmed(false); }}
              className="w-full"
            />
            <div className="flex gap-3 mt-4">
              {[25, 50, 75, 100].map(pct => (
                <button
                  key={pct}
                  data-testid={`reinvest-pct-${pct}`}
                  onClick={() => { setAmount(Math.floor(availableEarnings * pct / 100)); setConfirmed(false); }}
                  className="flex-1 py-2 rounded-lg bg-secondary hover:bg-primary/20 hover:text-primary border border-border text-xs font-bold transition-colors"
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>

          {confirmed ? (
            <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
              <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
              <div>
                <p className="font-bold text-green-500 text-sm">Reinvest confirmed!</p>
                <p className="text-xs text-muted-foreground">${amount.toLocaleString()} USDT added to your stake.</p>
              </div>
            </div>
          ) : (
            <Button
              data-testid="reinvest-submit-btn"
              className="w-full h-14 text-base font-bold bg-primary hover:bg-primary/90 rounded-xl shadow-[0_0_20px_rgba(26,111,250,0.3)]"
              onClick={handleReinvest}
              disabled={loading || amount <= 0}
            >
              {loading ? (
                <span className="flex items-center gap-2"><RefreshCw className="w-4 h-4 animate-spin" /> Processing…</span>
              ) : (
                <span className="flex items-center gap-2"><RefreshCw className="w-4 h-4" /> Reinvest Now</span>
              )}
            </Button>
          )}
        </div>

        {/* Preview side */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 flex flex-col justify-center space-y-6 shadow-[0_0_30px_rgba(26,111,250,0.08)]">
          <h3 className="text-lg font-bold font-display">After Reinvest Preview</h3>

          <div className="space-y-5">
            <div className="flex justify-between items-end border-b border-border/40 pb-4">
              <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Reinvest Amount</p>
              <p className="text-2xl font-black font-display text-primary">${amount.toLocaleString()}</p>
            </div>
            <div className="flex justify-between items-end border-b border-border/40 pb-4">
              <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">New Stake Total</p>
              <p className="text-2xl font-black font-display">${newStakedTotal.toLocaleString()}</p>
            </div>
            <div className="flex justify-between items-end border-b border-border/40 pb-4">
              <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">New Daily Yield</p>
              <p className="text-2xl font-black font-display text-green-500">+${newDailyYield.toFixed(2)}</p>
            </div>
            <div className="flex justify-between items-end border-b border-border/40 pb-4">
              <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">New Annual Yield</p>
              <p className="text-2xl font-black font-display text-green-500">+${(newStakedTotal * 0.80).toLocaleString()}</p>
            </div>
            <div className="flex justify-between items-end">
              <p className="text-sm font-bold uppercase tracking-wider">APY Rate</p>
              <p className="text-3xl font-black font-display text-primary">80%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Reinvest History */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h3 className="text-lg font-bold font-display mb-6">Reinvest History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-secondary/50 text-muted-foreground text-xs uppercase font-bold tracking-wider">
                <th className="px-6 py-4 rounded-l-xl">Date</th>
                <th className="px-6 py-4">Amount Reinvested</th>
                <th className="px-6 py-4">New Stake Total</th>
                <th className="px-6 py-4">Daily Yield After</th>
                <th className="px-6 py-4 rounded-r-xl">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {history.map(row => (
                <tr key={row.id} className="hover:bg-secondary/30 transition-colors">
                  <td className="px-6 py-4 text-muted-foreground">{row.date}</td>
                  <td className="px-6 py-4 font-bold text-cyan-400">+${row.amount.toLocaleString()} USDT</td>
                  <td className="px-6 py-4 font-bold">${row.newTotal.toLocaleString()} USDT</td>
                  <td className="px-6 py-4 font-bold text-green-500">+${row.dailyYield} USDT/day</td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 rounded-full bg-green-500/10 text-green-500 text-xs font-bold border border-green-500/20">
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </motion.div>
  );
}