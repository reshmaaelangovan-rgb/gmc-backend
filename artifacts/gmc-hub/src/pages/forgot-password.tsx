import { useState } from "react";
import { API_BASE } from "@/lib/api";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { GmcLogoFull } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Loader2, Mail, CheckCircle, Copy, Check } from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resetLink, setResetLink] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email address.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/forgot-password`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Something went wrong.");
      } else {
        setResetLink(data.resetLink);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(resetLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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

        {!resetLink ? (
          <>
            <Link href="/login" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
              <ArrowLeft className="w-4 h-4" />
              Back to Login
            </Link>

            <div className="mb-8">
              <h1 className="text-3xl font-display font-bold mb-2">Forgot Password?</h1>
              <p className="text-muted-foreground">
                Enter your account email and we'll generate a secure reset link for you.
              </p>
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
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 bg-card border-border pl-11 focus-visible:ring-primary"
                  />
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-base font-bold bg-primary hover:bg-primary/90 text-white rounded-xl shadow-[0_0_20px_rgba(26,111,250,0.3)] transition-all"
                disabled={loading}
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Generate Reset Link"}
              </Button>
            </form>

            <p className="mt-8 text-center text-muted-foreground text-sm font-medium">
              Remembered it?{" "}
              <Link href="/login" className="text-primary font-bold hover:underline">
                Log in
              </Link>
            </p>
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 border border-green-500/20 mx-auto">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>

            <div className="text-center">
              <h1 className="text-3xl font-display font-bold mb-2">Reset Link Ready</h1>
              <p className="text-muted-foreground text-sm">
                In production this would be emailed to{" "}
                <span className="text-foreground font-semibold">{email}</span>.
                Copy the link below to reset your password.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-card border border-border space-y-3">
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                Your reset link (expires in 1 hour)
              </p>
              <p className="text-xs text-primary break-all font-mono leading-relaxed">
                {resetLink}
              </p>
              <Button
                onClick={handleCopy}
                variant="outline"
                className="w-full h-10 text-sm font-semibold border-border hover:bg-primary/10 hover:border-primary hover:text-primary transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-2 text-green-500" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Reset Link
                  </>
                )}
              </Button>
            </div>

            <Link href={resetLink.replace(window.location.origin, "")}>
              <Button className="w-full h-12 text-base font-bold bg-primary hover:bg-primary/90 text-white rounded-xl shadow-[0_0_20px_rgba(26,111,250,0.3)] transition-all">
                Go to Reset Page →
              </Button>
            </Link>

            <p className="text-center text-sm text-muted-foreground">
              Wrong email?{" "}
              <button
                onClick={() => { setResetLink(""); setEmail(""); }}
                className="text-primary font-bold hover:underline"
              >
                Try again
              </button>
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}
