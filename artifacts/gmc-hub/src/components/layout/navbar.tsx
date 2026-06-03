import { Link, useLocation } from "wouter";
import { useTheme } from "@/context/theme-context";
import { Button } from "@/components/ui/button";
import { GmcLogoFull } from "@/components/ui/logo";
import { useAuth } from "@/context/auth-context";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sun, Moon, LogOut } from "lucide-react";

export default function Navbar() {
  const [, setLocation] = useLocation();
  const { isAuthenticated, user, logout } = useAuth();
  const { theme, setTheme } = useTheme();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/">
            <GmcLogoFull className="hover:opacity-80 transition-opacity cursor-pointer" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-8">
            <a href="/#how-it-works" className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors uppercase tracking-wide">How it works</a>
            <a href="/#plans" className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors uppercase tracking-wide">Plans</a>
            <a href="/#calculator" className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors uppercase tracking-wide">Calculator</a>
            <a href="/#referral" className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors uppercase tracking-wide">Referral</a>
            {isAuthenticated && (
              <Link href="/dashboard" className="text-sm font-bold text-primary hover:text-primary/80 transition-colors uppercase tracking-wide">Dashboard</Link>
            )}
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="w-9 h-9 flex items-center justify-center rounded-xl border border-border bg-secondary hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            {!isAuthenticated ? (
              <>
                <Button variant="ghost" className="hidden sm:inline-flex text-foreground font-bold hover:text-primary hover:bg-transparent" onClick={() => setLocation("/login")}>
                  Log In
                </Button>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 rounded-xl shadow-[0_0_20px_rgba(26,111,250,0.3)]" onClick={() => setLocation("/register")}>
                  Start Earning
                </Button>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <span className="hidden sm:inline-flex text-sm font-bold">{user?.name}</span>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-500 flex items-center justify-center font-bold font-display border border-blue-500/30 hover:bg-blue-500/30 transition-colors cursor-pointer">
                      {user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-52 bg-card border-border p-1.5">
                    <DropdownMenuItem onClick={() => setLocation("/dashboard")} className="cursor-pointer font-medium hover:bg-secondary rounded-lg px-3 py-2.5">
                      Dashboard
                    </DropdownMenuItem>
                    <div className="my-1 border-t border-border" />
                    <DropdownMenuItem
                      onClick={() => { logout(); setLocation("/"); }}
                      className="cursor-pointer font-semibold rounded-lg px-3 py-2.5 flex items-center gap-2.5 text-destructive bg-destructive/5 hover:bg-destructive/15 focus:text-destructive focus:bg-destructive/15 border border-destructive/20 hover:border-destructive/40 transition-all"
                    >
                      <LogOut className="w-4 h-4 shrink-0" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
