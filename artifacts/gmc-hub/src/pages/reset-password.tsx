import { useState, useEffect } from "react";
import { API_BASE } from "@/lib/api";
import { useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import { GmcLogoFull } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Eye, EyeOff, CheckCircle, XCircle, Lock } from "lucide-react";

export default function ResetPassword() {
  const [location, setLocation] = useLocation();
  const token = new URLSearchParams(window.location.search).get("token") ?? "";

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!token) setError("Invalid or missing reset token.");
  }, [token]);

  const requirements = [
    { label: "At least 8 characters", met: password.length >= 8 },
    { label: "Contains a number", met: /\d/.test(password) },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) { setError("Invalid reset token."); return; }
    if (password.length < 8) { setError("Password must be at least 8 characters."); return; }
    if (password !== confirm) { setError("Passwords do not match."); return; }

    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/reset-password`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Reset failed.");
      } else {
        setSuccess(true);
        setTimeout(() => setLocation("/login"), 3000);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 text-foreground font-sans">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="mb-8">
          <Link href="/">
            <GmcLogoFull />
          </Link>
        </div>

        {success ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="text-center space-y-6"
          >
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 mx-auto">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <div>
              <h1 className="text-3xl font-display font-bold mb-2">Password Reset!</h1>
              <p className="text-muted-foreground">
                Your password has been updated. Redirecting you to login…
              </p>
            </div>
            <Link href="/login">
              <Button className="w-full h-12 text-base font-bold bg-primary hover:bg-primary/90 text-white rounded-xl">
                Go to Login
              </Button>
            </Link>
          </motion.div>
        ) : (
          <>
            <div className="mb-8">
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 border border-primary/20 mx-auto mb-6">
                <Lock className="w-7 h-7 text-primary" />
              </div>
              <h1 className="text-3xl font-display font-bold mb-2 text-center">Set New Password</h1>
              <p className="text-muted-foreground text-center text-sm">
                Choose a strong password for your account.
              </p>
            </div>

            {!token && (
              <div className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm font-bold flex items-center gap-2">
                <XCircle className="w-4 h-4 flex-shrink-0" />
                Invalid or missing reset token. Please request a new reset link.
              </div>
            )}

            {error && token && (
              <div className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm font-bold flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-destructive flex-shrink-0" />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="password">New Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-12 bg-card border-border pr-12 focus-visible:ring-primary"
                    disabled={!token}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {password && (
                  <ul className="space-y-1 mt-2">
                    {requirements.map((r) => (
                      <li key={r.label} className={`flex items-center gap-2 text-xs font-medium transition-colors ${r.met ? "text-green-500" : "text-muted-foreground"}`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${r.met ? "bg-green-500" : "bg-muted-foreground"}`} />
                        {r.label}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirm">Confirm Password</Label>
                <div className="relative">
                  <Input
                    id="confirm"
                    type={showConfirm ? "text" : "password"}
                    placeholder="••••••••"
                    value={confirm}
                    onChange={(e) => setConfirm(e.target.value)}
                    className={`h-12 bg-card border-border pr-12 focus-visible:ring-primary ${confirm && confirm !== password ? "border-destructive focus-visible:ring-destructive" : confirm && confirm === password ? "border-green-500 focus-visible:ring-green-500" : ""}`}
                    disabled={!token}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {confirm && confirm !== password && (
                  <p className="text-xs text-destructive font-medium">Passwords do not match</p>
                )}
                {confirm && confirm === password && (
                  <p className="text-xs text-green-500 font-medium flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> Passwords match
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-base font-bold bg-primary hover:bg-primary/90 text-white rounded-xl shadow-[0_0_20px_rgba(26,111,250,0.3)] transition-all"
                disabled={loading || !token}
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Reset Password"}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              <Link href="/forgot-password" className="text-primary font-bold hover:underline">
                Request a new reset link
              </Link>
            </p>
          </>
        )}
      </motion.div>
    </div>
  );
}
