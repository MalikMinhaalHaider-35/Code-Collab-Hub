import { useMemo, useState } from "react";
import { Router as WouterRouter, Route, Switch } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

const starterSessions = [
  { name: "Sprint API", language: "TypeScript", viewers: 4, active: true },
  { name: "Interview Prep", language: "Python", viewers: 2, active: false },
  { name: "Bug Hunt", language: "JavaScript", viewers: 3, active: false },
];

type AuthMode = "login" | "signup";
type ViewMode = "auth" | "app" | "profile";

function makeId() {
  return Math.random().toString(36).slice(2, 10);
}

function AuthScreen({ onAuth }: { onAuth: () => void }) {
  const [mode, setMode] = useState<AuthMode>("login");

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.22),_transparent_30%),linear-gradient(180deg,_#07111f,_#0b1220)] text-white">
      <div className="mx-auto grid min-h-screen max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-sky-300">CollabCoder.app</p>
            <h1 className="mt-3 max-w-2xl text-4xl font-semibold leading-tight">
              Real-time code collaboration for teams that need to move fast.
            </h1>
            <p className="mt-4 max-w-xl text-sm text-slate-300">
              Sign up, log in, manage your profile, create sessions, and collaborate without
              expensive extras.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              "Multi-language editor",
              "Live sessions",
              "Simple sharing",
            ].map((item) => (
              <Card key={item} className="border-white/10 bg-slate-950/40 text-white">
                <CardContent className="p-4 text-sm text-slate-200">{item}</CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card className="border-white/10 bg-slate-950/70 text-white">
          <CardHeader>
            <CardTitle>{mode === "login" ? "Welcome back" : "Create account"}</CardTitle>
            <CardDescription className="text-slate-400">
              {mode === "login" ? "Login to continue." : "Sign up to start collaborating."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 rounded-2xl border border-white/10 bg-white/5 p-1">
              <button
                type="button"
                className={`rounded-xl px-4 py-2 text-sm ${mode === "login" ? "bg-white text-slate-900" : "text-slate-300"}`}
                onClick={() => setMode("login")}
              >
                Login
              </button>
              <button
                type="button"
                className={`rounded-xl px-4 py-2 text-sm ${mode === "signup" ? "bg-white text-slate-900" : "text-slate-300"}`}
                onClick={() => setMode("signup")}
              >
                Sign up
              </button>
            </div>
            <Input placeholder="Email" className="border-white/10 bg-white/5 text-white placeholder:text-slate-500" />
            {mode === "signup" && (
              <Input placeholder="Full name" className="border-white/10 bg-white/5 text-white placeholder:text-slate-500" />
            )}
            <Input type="password" placeholder="Password" className="border-white/10 bg-white/5 text-white placeholder:text-slate-500" />
            {mode === "signup" && (
              <Input placeholder="Username" className="border-white/10 bg-white/5 text-white placeholder:text-slate-500" />
            )}
            <Button type="button" onClick={onAuth} className="w-full bg-sky-500 text-white hover:bg-sky-400">
              {mode === "login" ? "Login" : "Create account"}
            </Button>
            <p className="text-center text-xs text-slate-400">
              This version keeps it simple and cheap — no heavy auth services.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Home({ onProfile, onLogout }: { onProfile: () => void; onLogout: () => void }) {
  const [code, setCode] = useState("function hello() {\n  return 'CollabCoder';\n}");
  const [message, setMessage] = useState("");
  const [sessionName, setSessionName] = useState("");
  const [activeSession, setActiveSession] = useState(starterSessions[0]);
  const [messages, setMessages] = useState([
    "Mina: I pushed the parser fix.",
    "You: Great, I’ll wire the save action.",
    "Ari: Sharing the link now.",
  ]);

  const stats = useMemo(
    () => [
      { label: "Live sessions", value: "12" },
      { label: "Languages", value: "8+" },
      { label: "Messages today", value: "84" },
    ],
    [],
  );

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.22),_transparent_30%),linear-gradient(180deg,_#07111f,_#0b1220)] text-white">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-6 px-4 py-6 lg:px-8">
        <header className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.28em] text-sky-300">CollabCoder.app</p>
              <h1 className="mt-2 text-3xl font-semibold">Real-time coding without the clutter</h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                Create a session, share the link, edit together, chat, and save snippets without
                expensive extras.
              </p>
            </div>
            <div className="flex gap-3">
              <Button
                type="button"
                className="bg-sky-500 text-white hover:bg-sky-400"
                onClick={() =>
                  setActiveSession({
                    name: sessionName || `Session ${makeId()}`,
                    language: "TypeScript",
                    viewers: 1,
                    active: true,
                  })
                }
              >
                New session
              </Button>
              <Button type="button" variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white/10">
                Share link
              </Button>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {stats.map((item) => (
              <Card key={item.label} className="border-white/10 bg-slate-950/40 text-white">
                <CardContent className="p-4">
                  <p className="text-sm text-slate-400">{item.label}</p>
                  <p className="mt-2 text-2xl font-semibold">{item.value}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </header>

        <div className="grid gap-6 xl:grid-cols-[1.1fr_1.9fr_1fr]">
          <Card className="border-white/10 bg-slate-950/60 text-white">
            <CardHeader>
              <CardTitle>Sessions</CardTitle>
              <CardDescription className="text-slate-400">Pick one and start editing.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {starterSessions.map((session) => (
                  <button
                    type="button"
                  key={session.name}
                    className={`w-full rounded-2xl border p-4 text-left transition ${activeSession.name === session.name ? "border-sky-400 bg-sky-500/15" : "border-white/10 bg-white/5 hover:bg-white/10"}`}
                    onClick={() => setActiveSession(session)}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium">{session.name}</p>
                      <p className="text-sm text-slate-400">{session.language}</p>
                    </div>
                    <Badge className="bg-sky-500/20 text-sky-200">{session.viewers} online</Badge>
                  </div>
                </button>
              ))}
              <Separator className="bg-white/10" />
              <div className="space-y-3">
                <Input
                  value={sessionName}
                  onChange={(event) => setSessionName(event.target.value)}
                  placeholder="Session name"
                  className="border-white/10 bg-white/5 text-white placeholder:text-slate-500"
                />
                <Button
                  type="button"
                  className="w-full bg-emerald-500 text-white hover:bg-emerald-400"
                  onClick={() =>
                    setActiveSession({
                      name: sessionName || `Session ${makeId()}`,
                      language: "JavaScript",
                      viewers: 1,
                      active: true,
                    })
                  }
                >
                  Create lightweight session
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-slate-950/60 text-white">
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <CardTitle>Editor</CardTitle>
                  <CardDescription className="text-slate-400">Editing {activeSession.name}.</CardDescription>
                </div>
                <Badge className="bg-emerald-500/20 text-emerald-200">Live</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2 text-xs">
                {["JavaScript", "Python", "C++", "Go"].map((lang) => (
                  <span key={lang} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-300">
                    {lang}
                  </span>
                ))}
              </div>
              <Textarea
                value={code}
                onChange={(event) => setCode(event.target.value)}
                className="min-h-[360px] border-white/10 bg-[#09111d] font-mono text-sm text-slate-100 placeholder:text-slate-500"
              />
              <div className="flex flex-wrap gap-3">
                <Button
                  type="button"
                  className="bg-sky-500 text-white hover:bg-sky-400"
                  onClick={() => setMessages((current) => [`You: Saved "${activeSession.name}"`, ...current])}
                >
                  Save snippet
                </Button>
                <Button type="button" variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white/10">
                  Copy share link
                </Button>
                <Button type="button" variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white/10">
                  Lock session
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-slate-950/60 text-white">
            <CardHeader>
              <CardTitle>Chat</CardTitle>
              <CardDescription className="text-slate-400">Quick collaboration notes.</CardDescription>
            </CardHeader>
            <CardContent className="flex h-full flex-col gap-4">
              <ScrollArea className="h-[340px] rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="space-y-3 text-sm">
                  {messages.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
              </ScrollArea>
              <Input
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Type a message"
                className="border-white/10 bg-white/5 text-white placeholder:text-slate-500"
              />
              <Button
                type="button"
                className="bg-indigo-500 text-white hover:bg-indigo-400"
                onClick={() => {
                  if (!message.trim()) return;
                  setMessages((current) => [`You: ${message.trim()}`, ...current]);
                  setMessage("");
                }}
              >
                Send
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function ProfileScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-[#07111f] text-white">
      <div className="mx-auto max-w-4xl px-4 py-6 lg:px-8">
        <Button type="button" variant="outline" className="border-white/15 bg-white/5 text-white" onClick={onBack}>
          Back
        </Button>
        <Card className="mt-4 border-white/10 bg-slate-950/70 text-white">
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription className="text-slate-400">Manage your public identity.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-3 md:grid-cols-2">
              <Input placeholder="Display name" className="border-white/10 bg-white/5 text-white placeholder:text-slate-500" />
              <Input placeholder="Username" className="border-white/10 bg-white/5 text-white placeholder:text-slate-500" />
            </div>
            <Input placeholder="Avatar URL" className="border-white/10 bg-white/5 text-white placeholder:text-slate-500" />
            <Textarea placeholder="Bio" className="min-h-28 border-white/10 bg-white/5 text-white placeholder:text-slate-500" />
            <Button type="button" className="w-fit bg-emerald-500 text-white hover:bg-emerald-400">
              Save profile
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [view, setView] = useState<ViewMode>("auth");
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          {view === "auth" ? (
            <AuthScreen onAuth={() => setView("app")} />
          ) : view === "profile" ? (
            <ProfileScreen onBack={() => setView("app")} />
          ) : (
            <div>
              <div className="flex justify-end gap-3 bg-[#07111f] px-4 pt-4 lg:px-8">
                <Button type="button" variant="outline" className="border-white/15 bg-white/5 text-white" onClick={() => setView("profile")}>
                  Profile
                </Button>
                <Button type="button" variant="outline" className="border-white/15 bg-white/5 text-white" onClick={() => setView("auth")}>
                  Logout
                </Button>
              </div>
              <Home onProfile={() => setView("profile")} onLogout={() => setView("auth")} />
            </div>
          )}
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
