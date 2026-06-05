import { useState, useEffect, useCallback } from "react";
import { API_BASE } from "@/lib/api";

type Status = "loading" | "login" | "denied" | "dashboard";
type Tab = "overview" | "users" | "stakes" | "transactions" | "withdrawals" | "settings";

interface Stats {
  totalUsers: number;
  totalStaked: string;
  totalEarned: string;
  totalTransactions: number;
  pendingStakes: number;
  pendingWithdrawals: number;
}

interface AdminUser {
  id: number;
  name: string;
  email: string;
  balance: number;
  staked: number;
  earned: number;
  referralCode: string;
  isAdmin: boolean;
  walletAddress: string | null;
  joinDate: string;
}

interface AdminStake {
  id: number;
  userId: number;
  userName: string | null;
  userEmail: string | null;
  amount: number;
  plan: string;
  apy: number;
  status: string;
  txHash: string | null;
  createdAt: string;
}

interface AdminWithdrawal {
  id: number;
  userId: number;
  userName: string | null;
  userEmail: string | null;
  amount: number;
  status: string;
  withdrawalAddress: string | null;
  txHash: string | null;
  createdAt: string;
}

interface AdminTransaction {
  id: number;
  userId: number;
  userName: string | null;
  userEmail: string | null;
  type: string;
  amount: number;
  status: string;
  description: string | null;
  txHash: string | null;
  createdAt: string;
}

interface PlatformSettings {
  showCompoundingModule: boolean;
  referralCommissionPct: number;
  minDepositAmount: number;
  welcomeBonusAmount: number;
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    pending: "bg-yellow-500/20 text-yellow-400",
    active: "bg-green-500/20 text-green-400",
    completed: "bg-blue-500/20 text-blue-400",
    cancelled: "bg-red-500/20 text-red-400",
  };
  return (
    <span className={`text-xs px-2 py-1 rounded-full font-medium ${styles[status] ?? "bg-gray-500/20 text-gray-400"}`}>
      {status}
    </span>
  );
}

export default function Admin() {
  const [status, setStatus] = useState<Status>("loading");
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [stats, setStats] = useState<Stats | null>(null);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [stakes, setStakes] = useState<AdminStake[]>([]);
  const [withdrawals, setWithdrawals] = useState<AdminWithdrawal[]>([]);
  const [transactions, setTransactions] = useState<AdminTransaction[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [actionLoading, setActionLoading] = useState<number | null>(null);
  const [editingPlanId, setEditingPlanId] = useState<number | null>(null);
  const [editPlan, setEditPlan] = useState("regular");
  const [editApy, setEditApy] = useState("");

  const [settings, setSettings] = useState<PlatformSettings>({
    showCompoundingModule: true,
    referralCommissionPct: 5,
    minDepositAmount: 500,
    welcomeBonusAmount: 0,
  });
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);

  const loadDashboard = useCallback(async () => {
    const [statsRes, usersRes, stakesRes, txRes, wdRes, settingsRes] = await Promise.all([
      fetch(`${API_BASE}/api/admin/stats`, { credentials: "include" }),
      fetch(`${API_BASE}/api/admin/users`, { credentials: "include" }),
      fetch(`${API_BASE}/api/admin/stakes`, { credentials: "include" }),
      fetch(`${API_BASE}/api/admin/transactions`, { credentials: "include" }),
      fetch(`${API_BASE}/api/admin/withdrawals`, { credentials: "include" }),
      fetch(`${API_BASE}/api/admin/settings`, { credentials: "include" }),
    ]);
    if (statsRes.ok) {
      const [statsData, usersData, stakesData, txData, wdData, settingsData] = await Promise.all([
        statsRes.json(),
        usersRes.json(),
        stakesRes.json(),
        txRes.json(),
        wdRes.ok ? wdRes.json() : Promise.resolve([]),
        settingsRes.ok ? settingsRes.json() : Promise.resolve({}),
      ]);
      setStats(statsData);
      setUsers(usersData);
      setStakes(stakesData);
      setTransactions(txData);
      setWithdrawals(wdData);
      setSettings({
        showCompoundingModule: settingsData.showCompoundingModule ?? true,
        referralCommissionPct: settingsData.referralCommissionPct ?? 5,
        minDepositAmount: settingsData.minDepositAmount ?? 500,
        welcomeBonusAmount: settingsData.welcomeBonusAmount ?? 0,
      });
      setStatus("dashboard");
    }
  }, []);

  useEffect(() => {
    fetch(`${API_BASE}/api/admin/stats`, { credentials: "include" }).then((res) => {
      if (res.status === 401) setStatus("login");
      else if (res.status === 403) setStatus("denied");
      else if (res.ok) loadDashboard();
      else setStatus("login");
    }).catch(() => setStatus("login"));
  }, [loadDashboard]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError("");
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) { setLoginError(data.error ?? "Login failed"); return; }
      if (!data.isAdmin) {
        setLoginError("Access denied. Admin accounts only.");
        await fetch(`${API_BASE}/api/auth/logout`, { method: "POST", credentials: "include" });
        return;
      }
      await loadDashboard();
    } catch {
      setLoginError("Network error. Please try again.");
    } finally {
      setLoginLoading(false);
    }
  }

  async function handleLogout() {
    await fetch(`${API_BASE}/api/auth/logout`, { method: "POST", credentials: "include" });
    setStatus("login");
    setStats(null);
    setUsers([]);
    setStakes([]);
    setTransactions([]);
    setWithdrawals([]);
    setEmail("");
    setPassword("");
  }

  async function updateStakeStatus(stakeId: number, newStatus: string) {
    setActionLoading(stakeId);
    try {
      const res = await fetch(`${API_BASE}/api/admin/stakes/${stakeId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setStakes((prev) => prev.map((s) => (s.id === stakeId ? { ...s, status: newStatus } : s)));
        fetch(`${API_BASE}/api/admin/stats`, { credentials: "include" }).then((r) => r.json()).then(setStats);
      }
    } finally {
      setActionLoading(null);
    }
  }

  async function updateStakePlan(stakeId: number) {
    setActionLoading(stakeId);
    try {
      const res = await fetch(`${API_BASE}/api/admin/stakes/${stakeId}/plan`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ plan: editPlan, apy: editApy ? Number(editApy) : undefined }),
      });
      if (res.ok) {
        const updated = await res.json();
        setStakes((prev) => prev.map((s) => (s.id === stakeId ? { ...s, plan: updated.plan, apy: updated.apy } : s)));
        setEditingPlanId(null);
      }
    } finally {
      setActionLoading(null);
    }
  }

  async function handleWithdrawalAction(id: number, action: "approve" | "reject") {
    setActionLoading(id);
    try {
      const res = await fetch(`${API_BASE}/api/admin/withdrawals/${id}/${action}`, {
        method: "POST",
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) {
        setWithdrawals((prev) => prev.map((w) => w.id === id ? { ...w, status: data.status ?? (action === "approve" ? "completed" : "cancelled"), txHash: data.txHash ?? w.txHash } : w));
        fetch(`${API_BASE}/api/admin/stats`, { credentials: "include" }).then((r) => r.json()).then(setStats);
      } else {
        alert(data.error ?? "Action failed");
      }
    } finally {
      setActionLoading(null);
    }
  }

  async function saveSettings(patch: Partial<PlatformSettings>) {
    setSettingsSaving(true);
    setSettingsSaved(false);
    const payload: Record<string, unknown> = {};
    if (patch.showCompoundingModule !== undefined) payload.showCompoundingModule = patch.showCompoundingModule;
    if (patch.referralCommissionPct !== undefined) payload.referralCommissionPct = patch.referralCommissionPct;
    if (patch.minDepositAmount !== undefined) payload.minDepositAmount = patch.minDepositAmount;
    if (patch.welcomeBonusAmount !== undefined) payload.welcomeBonusAmount = patch.welcomeBonusAmount;
    try {
      const res = await fetch(`${API_BASE}/api/admin/settings`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const updated = await res.json();
        setSettings({
          showCompoundingModule: updated.showCompoundingModule,
          referralCommissionPct: updated.referralCommissionPct,
          minDepositAmount: updated.minDepositAmount,
          welcomeBonusAmount: updated.welcomeBonusAmount,
        });
        setSettingsSaved(true);
        setTimeout(() => setSettingsSaved(false), 2500);
      }
    } finally {
      setSettingsSaving(false);
    }
  }

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (status === "denied") {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex flex-col items-center justify-center gap-4">
        <div className="text-red-400 text-4xl font-bold">Access Denied</div>
        <p className="text-gray-500">This account does not have admin privileges.</p>
        <button onClick={handleLogout} className="mt-2 px-5 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-sm transition-colors">Sign Out</button>
      </div>
    );
  }

  if (status === "login") {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center px-4">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="text-2xl font-bold text-white tracking-tight">GMC Hub</div>
            <div className="text-gray-600 text-sm mt-1">Administrator Panel</div>
          </div>
          <form onSubmit={handleLogin} className="bg-[#111118] border border-white/10 rounded-2xl p-8 space-y-5">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wider">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#0a0a0f] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-700 focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="admin@gmchub.io" required autoComplete="username" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wider">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#0a0a0f] border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-700 focus:outline-none focus:border-blue-500 transition-colors"
                placeholder="••••••••" required autoComplete="current-password" />
            </div>
            {loginError && <p className="text-red-400 text-sm bg-red-500/10 px-4 py-3 rounded-lg">{loginError}</p>}
            <button type="submit" disabled={loginLoading}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-colors text-sm">
              {loginLoading ? "Signing in..." : "Sign In to Admin Panel"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const pendingCount = stakes.filter((s) => s.status === "pending").length;
  const pendingWithdrawalCount = withdrawals.filter((w) => w.status === "pending").length;

  function downloadCsv(endpoint: string) {
    const a = document.createElement("a");
    a.href = `/api/admin/export/${endpoint}`;
    a.download = "";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "users", label: `Users (${users.length})` },
    { id: "stakes", label: `Stakes (${stakes.length})` },
    { id: "withdrawals", label: `Withdrawals${pendingWithdrawalCount > 0 ? ` ⚠️ ${pendingWithdrawalCount}` : ` (${withdrawals.length})`}` },
    { id: "transactions", label: `Transactions (${transactions.length})` },
    { id: "settings", label: "Settings" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-[#111118]/95 backdrop-blur px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-sm">G</div>
          <div>
            <span className="font-bold text-white text-sm">GMC Hub</span>
            <span className="text-gray-600 text-xs ml-2">Admin Panel</span>
          </div>
        </div>
        <button onClick={handleLogout} className="text-sm text-gray-500 hover:text-white transition-colors px-4 py-2 border border-white/10 hover:border-white/20 rounded-xl">Sign Out</button>
      </header>

      <div className="max-w-7xl mx-auto px-8 py-8">
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
            {[
              { label: "Total Users", value: stats.totalUsers.toLocaleString(), highlight: false },
              { label: "Total Staked", value: `$${Number(stats.totalStaked).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, highlight: false },
              { label: "Total Earned", value: `$${Number(stats.totalEarned).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, highlight: false },
              { label: "Transactions", value: stats.totalTransactions.toLocaleString(), highlight: false },
              { label: "Pending Stakes", value: stats.pendingStakes.toLocaleString(), highlight: stats.pendingStakes > 0 },
              { label: "Pending Withdrawals", value: stats.pendingWithdrawals.toLocaleString(), highlight: stats.pendingWithdrawals > 0 },
            ].map((stat) => (
              <div key={stat.label} className={`bg-[#111118] border rounded-2xl p-5 ${stat.highlight ? "border-yellow-500/40" : "border-white/10"}`}>
                <div className="text-gray-600 text-xs mb-2 font-medium uppercase tracking-wider">{stat.label}</div>
                <div className={`text-2xl font-bold ${stat.highlight ? "text-yellow-400" : "text-white"}`}>{stat.value}</div>
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-0 mb-8 border-b border-white/10 overflow-x-auto">
          {tabs.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 text-sm font-medium transition-colors border-b-2 -mb-px whitespace-nowrap ${
                activeTab === tab.id ? "border-blue-500 text-white" : "border-transparent text-gray-500 hover:text-gray-300"
              }`}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-4">
            {pendingCount > 0 && (
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-6">
                <p className="text-yellow-400 font-semibold mb-1">{pendingCount} pending stake{pendingCount > 1 ? "s" : ""} require review</p>
                <button onClick={() => setActiveTab("stakes")} className="mt-2 px-4 py-2 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400 rounded-xl text-sm transition-colors font-medium">Review Stakes</button>
              </div>
            )}
            {pendingWithdrawalCount > 0 && (
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6">
                <p className="text-blue-400 font-semibold mb-1">{pendingWithdrawalCount} pending withdrawal{pendingWithdrawalCount > 1 ? "s" : ""} require processing</p>
                <button onClick={() => setActiveTab("withdrawals")} className="mt-2 px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-xl text-sm transition-colors font-medium">Process Withdrawals</button>
              </div>
            )}
            {pendingCount === 0 && pendingWithdrawalCount === 0 && (
              <div className="bg-[#111118] border border-white/10 rounded-2xl p-6">
                <p className="text-gray-400 text-sm">No pending actions. All stakes and withdrawals are up to date.</p>
              </div>
            )}
          </div>
        )}

        {/* USERS */}
        {activeTab === "users" && (
          <div className="bg-[#111118] border border-white/10 rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-300">{users.length} users registered</span>
              <button onClick={() => downloadCsv("users")} className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm text-gray-300 transition-colors font-medium">
                ⬇ Export CSV
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    {["ID","Name","Email","Balance","Staked","Earned","Wallet","Role","Joined"].map(h => (
                      <th key={h} className="px-5 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-4 text-gray-600 text-xs">#{u.id}</td>
                      <td className="px-5 py-4 font-medium">{u.name}</td>
                      <td className="px-5 py-4 text-gray-400">{u.email}</td>
                      <td className="px-5 py-4 text-right text-gray-300">${Number(u.balance).toFixed(2)}</td>
                      <td className="px-5 py-4 text-right text-blue-400 font-medium">${Number(u.staked).toFixed(2)}</td>
                      <td className="px-5 py-4 text-right text-green-400 font-medium">${Number(u.earned).toFixed(2)}</td>
                      <td className="px-5 py-4 text-gray-600 text-xs font-mono">
                        {u.walletAddress ? `${u.walletAddress.slice(0,6)}...${u.walletAddress.slice(-4)}` : "—"}
                      </td>
                      <td className="px-5 py-4">
                        {u.isAdmin
                          ? <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded-full font-medium">Admin</span>
                          : <span className="text-xs bg-gray-500/20 text-gray-500 px-2 py-1 rounded-full">User</span>}
                      </td>
                      <td className="px-5 py-4 text-gray-600 text-xs">{u.joinDate}</td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr><td colSpan={9} className="px-5 py-12 text-center text-gray-700">No users yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* STAKES */}
        {activeTab === "stakes" && (
          <div className="bg-[#111118] border border-white/10 rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-300">{stakes.length} stakes total · {pendingCount} pending</span>
              <button onClick={() => downloadCsv("stakes")} className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm text-gray-300 transition-colors font-medium">
                ⬇ Export CSV
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    {["ID","User","Amount","Plan / APY","Status","TX Hash","Date","Status Action","Plan Action"].map(h => (
                      <th key={h} className="px-5 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {stakes.map((s) => (
                    <tr key={s.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-4 text-gray-600 text-xs">#{s.id}</td>
                      <td className="px-5 py-4">
                        <div className="font-medium">{s.userName ?? "—"}</div>
                        <div className="text-gray-600 text-xs">{s.userEmail ?? ""}</div>
                      </td>
                      <td className="px-5 py-4 text-right font-semibold">${Number(s.amount).toFixed(2)}</td>
                      <td className="px-5 py-4">
                        {editingPlanId === s.id ? (
                          <div className="flex gap-1 items-center min-w-[220px]">
                            <select value={editPlan} onChange={e => setEditPlan(e.target.value)}
                              className="bg-[#0a0a0f] border border-white/20 text-white text-xs rounded-lg px-2 py-1">
                              <option value="regular">Regular</option>
                              <option value="fixed">Fixed</option>
                            </select>
                            <input value={editApy} onChange={e => setEditApy(e.target.value)} placeholder="APY%"
                              className="bg-[#0a0a0f] border border-white/20 text-white text-xs rounded-lg px-2 py-1 w-16" />
                          </div>
                        ) : (
                          <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded-full">{s.plan} — {s.apy}% APY</span>
                        )}
                      </td>
                      <td className="px-5 py-4"><StatusBadge status={s.status} /></td>
                      <td className="px-5 py-4 text-gray-600 text-xs font-mono max-w-[120px] truncate">{s.txHash || "—"}</td>
                      <td className="px-5 py-4 text-gray-600 text-xs">{s.createdAt}</td>
                      <td className="px-5 py-4">
                        {s.status === "pending" ? (
                          <div className="flex gap-2">
                            <button disabled={actionLoading === s.id} onClick={() => updateStakeStatus(s.id, "active")}
                              className="px-3 py-1.5 text-xs bg-green-500/20 hover:bg-green-500/30 text-green-400 rounded-lg transition-colors disabled:opacity-50 font-medium">Approve</button>
                            <button disabled={actionLoading === s.id} onClick={() => updateStakeStatus(s.id, "cancelled")}
                              className="px-3 py-1.5 text-xs bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors disabled:opacity-50 font-medium">Reject</button>
                          </div>
                        ) : (
                          <span className="text-gray-700 text-xs">—</span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        {editingPlanId === s.id ? (
                          <div className="flex gap-1">
                            <button disabled={actionLoading === s.id} onClick={() => updateStakePlan(s.id)}
                              className="px-3 py-1.5 text-xs bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg font-medium disabled:opacity-50">Save</button>
                            <button onClick={() => setEditingPlanId(null)}
                              className="px-3 py-1.5 text-xs bg-gray-500/20 hover:bg-gray-500/30 text-gray-400 rounded-lg font-medium">Cancel</button>
                          </div>
                        ) : (
                          <button onClick={() => { setEditingPlanId(s.id); setEditPlan(s.plan); setEditApy(String(s.apy)); }}
                            className="px-3 py-1.5 text-xs bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 rounded-lg font-medium">Edit Plan</button>
                        )}
                      </td>
                    </tr>
                  ))}
                  {stakes.length === 0 && (
                    <tr><td colSpan={9} className="px-5 py-12 text-center text-gray-700">No stakes yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* WITHDRAWALS */}
        {activeTab === "withdrawals" && (
          <div className="bg-[#111118] border border-white/10 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    {["ID","User","Amount","To Address","Status","TX Hash","Date","Actions"].map(h => (
                      <th key={h} className="px-5 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {withdrawals.map((w) => (
                    <tr key={w.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-4 text-gray-600 text-xs">#{w.id}</td>
                      <td className="px-5 py-4">
                        <div className="font-medium">{w.userName ?? "—"}</div>
                        <div className="text-gray-600 text-xs">{w.userEmail ?? ""}</div>
                      </td>
                      <td className="px-5 py-4 font-semibold text-right">${Number(w.amount).toFixed(2)}</td>
                      <td className="px-5 py-4 text-gray-400 font-mono text-xs max-w-[160px] truncate">{w.withdrawalAddress ?? "—"}</td>
                      <td className="px-5 py-4"><StatusBadge status={w.status} /></td>
                      <td className="px-5 py-4 text-gray-600 text-xs font-mono max-w-[120px] truncate">{w.txHash ?? "—"}</td>
                      <td className="px-5 py-4 text-gray-600 text-xs">{w.createdAt}</td>
                      <td className="px-5 py-4">
                        {w.status === "pending" ? (
                          <div className="flex gap-2">
                            <button disabled={actionLoading === w.id} onClick={() => handleWithdrawalAction(w.id, "approve")}
                              className="px-3 py-1.5 text-xs bg-green-500/20 hover:bg-green-500/30 text-green-400 rounded-lg transition-colors disabled:opacity-50 font-medium">
                              {actionLoading === w.id ? "Processing…" : "Approve & Send"}
                            </button>
                            <button disabled={actionLoading === w.id} onClick={() => handleWithdrawalAction(w.id, "reject")}
                              className="px-3 py-1.5 text-xs bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors disabled:opacity-50 font-medium">Reject</button>
                          </div>
                        ) : (
                          <span className="text-gray-700 text-xs">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {withdrawals.length === 0 && (
                    <tr><td colSpan={8} className="px-5 py-12 text-center text-gray-700">No withdrawals yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TRANSACTIONS */}
        {activeTab === "transactions" && (
          <div className="bg-[#111118] border border-white/10 rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-300">{transactions.length} transactions total</span>
              <button onClick={() => downloadCsv("transactions")} className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm text-gray-300 transition-colors font-medium">
                ⬇ Export CSV
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    {["ID","User","Type","Amount","Status","Description","Date"].map(h => (
                      <th key={h} className="px-5 py-4 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-4 text-gray-600 text-xs">#{tx.id}</td>
                      <td className="px-5 py-4">
                        <div className="font-medium">{tx.userName ?? "—"}</div>
                        <div className="text-gray-600 text-xs">{tx.userEmail ?? ""}</div>
                      </td>
                      <td className="px-5 py-4"><span className="capitalize text-gray-300">{tx.type}</span></td>
                      <td className="px-5 py-4 text-right font-semibold">${Number(tx.amount).toFixed(2)}</td>
                      <td className="px-5 py-4"><StatusBadge status={tx.status} /></td>
                      <td className="px-5 py-4 text-gray-500 text-xs max-w-[200px] truncate">{tx.description || "—"}</td>
                      <td className="px-5 py-4 text-gray-600 text-xs">{tx.createdAt}</td>
                    </tr>
                  ))}
                  {transactions.length === 0 && (
                    <tr><td colSpan={7} className="px-5 py-12 text-center text-gray-700">No transactions yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {activeTab === "settings" && (
          <div className="space-y-6 max-w-2xl">
            {/* Module Visibility */}
            <div className="bg-[#111118] border border-white/10 rounded-2xl p-6">
              <h3 className="text-base font-semibold text-white mb-1">Dashboard Module Visibility</h3>
              <p className="text-gray-500 text-sm mb-6">Control which features are visible to users inside the dashboard.</p>
              <div className="border border-white/10 rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-6 py-5">
                  <div>
                    <p className="text-sm font-semibold text-white">Daily Compounding Module</p>
                    <p className="text-xs text-gray-500 mt-1">The compounding toggle shown in the Regular Plan calculator.</p>
                  </div>
                  <button disabled={settingsSaving} onClick={() => saveSettings({ showCompoundingModule: !settings.showCompoundingModule })}
                    className={`shrink-0 ml-6 px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border-2 transition-all disabled:opacity-50 ${
                      settings.showCompoundingModule
                        ? "bg-green-500/20 border-green-500/50 text-green-400 hover:bg-red-500/20 hover:border-red-500/50 hover:text-red-400"
                        : "bg-red-500/20 border-red-500/50 text-red-400 hover:bg-green-500/20 hover:border-green-500/50 hover:text-green-400"
                    }`}>
                    {settingsSaving ? "Saving…" : settings.showCompoundingModule ? "Visible" : "Hidden"}
                  </button>
                </div>
              </div>
              {settingsSaved && (
                <p className="text-green-400 text-xs font-medium mt-4 bg-green-500/10 border border-green-500/20 rounded-lg px-4 py-3">
                  Settings saved successfully.
                </p>
              )}
            </div>

            {/* Incentive Management */}
            <div className="bg-[#111118] border border-white/10 rounded-2xl p-6">
              <h3 className="text-base font-semibold text-white mb-1">Incentive Management</h3>
              <p className="text-gray-500 text-sm mb-6">Configure referral commissions, minimum deposits, and bonus amounts.</p>
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wider">Referral Commission %</label>
                  <div className="flex gap-3">
                    <input type="number" min={0} max={100} step={0.5}
                      defaultValue={settings.referralCommissionPct}
                      id="referral-pct"
                      className="flex-1 bg-[#0a0a0f] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors" />
                    <button onClick={() => {
                      const val = parseFloat((document.getElementById("referral-pct") as HTMLInputElement).value);
                      if (!isNaN(val)) saveSettings({ referralCommissionPct: val });
                    }} disabled={settingsSaving}
                      className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-semibold transition-colors disabled:opacity-50">Save</button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wider">Minimum Deposit (USDT)</label>
                  <div className="flex gap-3">
                    <input type="number" min={1}
                      defaultValue={settings.minDepositAmount}
                      id="min-deposit"
                      className="flex-1 bg-[#0a0a0f] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors" />
                    <button onClick={() => {
                      const val = parseFloat((document.getElementById("min-deposit") as HTMLInputElement).value);
                      if (!isNaN(val)) saveSettings({ minDepositAmount: val });
                    }} disabled={settingsSaving}
                      className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-semibold transition-colors disabled:opacity-50">Save</button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wider">Welcome Bonus (USDT) — 0 = off</label>
                  <div className="flex gap-3">
                    <input type="number" min={0}
                      defaultValue={settings.welcomeBonusAmount}
                      id="welcome-bonus"
                      className="flex-1 bg-[#0a0a0f] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors" />
                    <button onClick={() => {
                      const val = parseFloat((document.getElementById("welcome-bonus") as HTMLInputElement).value);
                      if (!isNaN(val)) saveSettings({ welcomeBonusAmount: val });
                    }} disabled={settingsSaving}
                      className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-semibold transition-colors disabled:opacity-50">Save</button>
                  </div>
                  <p className="text-gray-600 text-xs mt-2">Currently: <span className="text-white font-medium">${settings.welcomeBonusAmount} USDT</span> (0 = disabled)</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
