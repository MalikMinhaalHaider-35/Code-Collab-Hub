import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AlertCircle, Code2, Users, Zap, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const { login } = useApp();
  const [, navigate] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email || !password) { setError("Please fill in all fields."); return; }
    setLoading(true);
    setTimeout(() => {
      const result = login(email, password);
      setLoading(false);
      if (result.ok) {
        navigate("/dashboard");
      } else {
        setError(result.error ?? "Login failed.");
      }
    }, 400);
  };

  return (
    <div className="min-h-screen bg-background flex">
      <div className="hidden lg:flex lg:flex-col lg:justify-between lg:w-1/2 bg-gradient-to-br from-blue-600/20 via-background to-background p-12 border-r border-border">
        <div>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
              <Code2 size={18} className="text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">CollabCoder</span>
          </div>
          <h1 className="mt-16 text-4xl font-bold text-foreground leading-tight">
            Code together,<br />ship faster.
          </h1>
          <p className="mt-4 text-muted-foreground text-lg">
            Real-time collaborative code editing with chat, session sharing, and multi-language support.
          </p>
        </div>
        <div className="space-y-5">
          {[
            { icon: <Zap size={18} className="text-blue-400" />, title: "Real-time collaboration", desc: "See edits as they happen, live." },
            { icon: <Users size={18} className="text-emerald-400" />, title: "Session sharing", desc: "Share a link, anyone can join instantly." },
            { icon: <Code2 size={18} className="text-violet-400" />, title: "8+ languages", desc: "JS, Python, C++, Go, Rust and more." },
          ].map((f) => (
            <div key={f.title} className="flex gap-4 items-start">
              <div className="w-9 h-9 rounded-lg bg-card border border-border flex items-center justify-center shrink-0">{f.icon}</div>
              <div>
                <p className="font-medium text-foreground">{f.title}</p>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">Demo admin: admin@collabcoder.app / admin123</p>
      </div>

      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-3 mb-8 lg:hidden">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
              <Code2 size={18} className="text-white" />
            </div>
            <span className="text-xl font-bold">CollabCoder</span>
          </div>

          <Card className="border-border bg-card">
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl">Welcome back</CardTitle>
              <CardDescription>Login to your CollabCoder account.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="flex items-center gap-2 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    <AlertCircle size={15} /> {error}
                  </div>
                )}
                <div className="space-y-1">
                  <label className="text-sm font-medium text-foreground">Email</label>
                  <Input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-background border-border"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-foreground">Password</label>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-background border-border pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
                      tabIndex={-1}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white" disabled={loading}>
                  {loading ? "Logging in..." : "Login"}
                </Button>
              </form>
              <p className="mt-5 text-center text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link href="/signup" className="text-blue-400 hover:underline font-medium">Sign up</Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
