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

function Home() {
  const [code, setCode] = useState("function hello() {\\n  return 'CollabCoder';\\n}");
  const [message, setMessage] = useState("");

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
              <Button className="bg-sky-500 text-white hover:bg-sky-400">New session</Button>
              <Button variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white/10">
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
                  key={session.name}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:bg-white/10"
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
                <Input placeholder="Session name" className="border-white/10 bg-white/5 text-white placeholder:text-slate-500" />
                <Button className="w-full bg-emerald-500 text-white hover:bg-emerald-400">Create lightweight session</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-slate-950/60 text-white">
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <CardTitle>Editor</CardTitle>
                  <CardDescription className="text-slate-400">Monaco-ready workspace preview.</CardDescription>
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
                <Button className="bg-sky-500 text-white hover:bg-sky-400">Save snippet</Button>
                <Button variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white/10">
                  Copy share link
                </Button>
                <Button variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white/10">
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
                  <p><span className="text-sky-300">Mina:</span> I pushed the parser fix.</p>
                  <p><span className="text-emerald-300">You:</span> Great, I’ll wire the save action.</p>
                  <p><span className="text-violet-300">Ari:</span> Sharing the link now.</p>
                </div>
              </ScrollArea>
              <Input
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Type a message"
                className="border-white/10 bg-white/5 text-white placeholder:text-slate-500"
              />
              <Button className="bg-indigo-500 text-white hover:bg-indigo-400">Send</Button>
            </CardContent>
          </Card>
        </div>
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
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
