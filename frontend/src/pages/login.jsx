import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle2, LockKeyhole, Package, Sparkles, Store, Warehouse } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { useAuth } from "../lib/auth-context";

const API_URL = import.meta.env.VITE_API_URL || "https://ims-hackniche3.onrender.com";

export default function Login() {
  const { login, loginDemo } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState("client");
  const [isSignup, setIsSignup] = useState(false);
  const [demoMode, setDemoMode] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", password: "", location: "" });
  const [status, setStatus] = useState({ loading: false, error: "" });

  const update = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));

  const goToWorkspace = (selectedRole) => {
    localStorage.setItem("userRole", selectedRole);
    navigate(selectedRole === "admin" ? "/warehouse-dashboard" : "/client-dashboard");
  };

  const handleDemoLogin = () => {
    loginDemo(role);
    goToWorkspace(role);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ loading: true, error: "" });

    if (demoMode) {
      handleDemoLogin();
      return;
    }

    try {
      if (role === "admin") {
        setStatus({ loading: false, error: "Google sign-in must be configured on the backend before admin production login is enabled." });
        return;
      }

      const endpoint = isSignup ? "/api/clients/register" : "/api/clients/login";
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          isSignup
            ? { name: form.name, email: form.email, password: form.password, location: form.location }
            : { email: form.email, password: form.password }
        ),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || data.error || "Authentication failed");

      login({ id: data.client?.id, name: data.client?.name || form.email, email: form.email, role: "client", location: data.client?.location || form.location }, data.token);
      goToWorkspace("client");
    } catch (error) {
      console.error("Authentication failed", error);
      setStatus({ loading: false, error: error.message });
    }
  };

  return (
    <main className="relative flex min-h-screen items-center overflow-hidden bg-slate-950 px-4 py-8 text-white sm:px-6">
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-blue-600/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
      <div className="relative mx-auto grid w-full max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] shadow-2xl shadow-blue-950/40 backdrop-blur-xl lg:grid-cols-[1.05fr_0.95fr]">
        <section className="hidden flex-col justify-between p-10 lg:flex xl:p-14">
          <div>
            <div className="mb-12 flex items-center gap-3">
              <div className="rounded-xl bg-blue-500 p-2.5"><Package className="h-6 w-6" aria-hidden="true" /></div>
              <span className="text-xl font-bold tracking-tight">StockPilot</span>
            </div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-blue-300">Inventory, in sync</p>
            <h1 className="max-w-lg text-5xl font-bold leading-[1.08] tracking-tight xl:text-6xl">Move stock with confidence.</h1>
            <p className="mt-6 max-w-md text-lg leading-8 text-slate-300">A calmer operating system for warehouses and the shops they serve.</p>
          </div>
          <div className="space-y-4 text-sm text-slate-300">
            {["Live stock visibility", "Faster, smarter fulfilment", "A clean trail from scan to sale"].map((item) => (
              <div key={item} className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />{item}</div>
            ))}
          </div>
        </section>

        <Card className="rounded-none border-0 bg-white text-slate-900 dark:bg-slate-900 dark:text-white">
          <CardHeader className="space-y-5 p-6 pb-2 sm:p-10 sm:pb-3">
            <div className="flex items-center gap-3 lg:hidden">
              <div className="rounded-xl bg-blue-600 p-2"><Package className="h-5 w-5 text-white" aria-hidden="true" /></div>
              <span className="font-bold">StockPilot</span>
            </div>
            <div>
              <CardTitle className="text-3xl tracking-tight">Welcome back</CardTitle>
              <CardDescription className="mt-2 text-base">Choose your workspace to continue.</CardDescription>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[{ id: "client", label: "Shop owner", icon: Store }, { id: "admin", label: "Warehouse admin", icon: Warehouse }].map(({ id, label, icon: Icon }) => (
                <button key={id} type="button" onClick={() => setRole(id)} className={`flex min-h-14 items-center gap-3 rounded-xl border px-4 text-left text-sm font-semibold transition-colors ${role === id ? "border-blue-600 bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300" : "border-slate-200 hover:border-blue-300 dark:border-slate-700"}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" /><span>{label}</span>
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm dark:border-slate-700 dark:bg-slate-800">
              <div className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-orange-500" aria-hidden="true" /><span className="font-medium">Demo mode</span></div>
              <button type="button" role="switch" aria-checked={demoMode} onClick={() => setDemoMode((value) => !value)} className={`relative h-6 w-11 rounded-full transition-colors ${demoMode ? "bg-blue-600" : "bg-slate-300 dark:bg-slate-600"}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${demoMode ? "translate-x-6" : "translate-x-1"}`} /></button>
            </div>
          </CardHeader>
          <CardContent className="p-6 pt-4 sm:p-10 sm:pt-5">
            <form onSubmit={handleSubmit} className="space-y-4">
              {!demoMode && isSignup && role === "client" && <div className="space-y-2"><Label htmlFor="name">Shop name</Label><Input id="name" value={form.name} onChange={update("name")} required /></div>}
              {!demoMode && <div className="space-y-2"><Label htmlFor="email">{role === "admin" ? "Admin email" : "Email address"}</Label><Input id="email" type="email" autoComplete="email" value={form.email} onChange={update("email")} required /></div>}
              {!demoMode && <div className="space-y-2"><Label htmlFor="password">Password</Label><Input id="password" type="password" autoComplete={isSignup ? "new-password" : "current-password"} value={form.password} onChange={update("password")} required /></div>}
              {!demoMode && isSignup && role === "client" && <div className="space-y-2"><Label htmlFor="location">Shop location</Label><Input id="location" value={form.location} onChange={update("location")} required /></div>}
              {status.error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300">{status.error}</p>}
              <Button type="submit" disabled={status.loading} className="h-12 w-full bg-blue-600 text-base hover:bg-blue-700">{status.loading ? "Signing you in…" : demoMode ? `Enter ${role === "admin" ? "admin" : "shop"} demo` : isSignup ? "Create account" : "Sign in"}<ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Button>
              {!demoMode && role === "client" && <button type="button" onClick={() => setIsSignup((value) => !value)} className="w-full text-center text-sm font-medium text-blue-600 hover:underline">{isSignup ? "Already have an account? Sign in" : "Need an account? Sign up"}</button>}
              {role === "admin" && !demoMode && <p className="flex items-center justify-center gap-2 text-xs text-slate-500"><LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />Google OAuth is required for production admin access.</p>}
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
