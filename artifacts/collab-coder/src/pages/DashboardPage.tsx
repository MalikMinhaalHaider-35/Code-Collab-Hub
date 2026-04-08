import { useState } from "react";
import { useLocation } from "wouter";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navbar from "@/components/Navbar";
import {
  Code2,
  Plus,
  Globe,
  Lock,
  Trash2,
  Play,
  Users,
  Clock,
  LayoutDashboard,
} from "lucide-react";

const LANGUAGES = [
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "python", label: "Python" },
  { value: "cpp", label: "C++" },
  { value: "go", label: "Go" },
  { value: "rust", label: "Rust" },
  { value: "java", label: "Java" },
  { value: "html", label: "HTML/CSS" },
];

const LANG_COLORS: Record<string, string> = {
  javascript: "bg-yellow-500/20 text-yellow-300",
  typescript: "bg-blue-500/20 text-blue-300",
  python: "bg-emerald-500/20 text-emerald-300",
  cpp: "bg-violet-500/20 text-violet-300",
  go: "bg-cyan-500/20 text-cyan-300",
  rust: "bg-orange-500/20 text-orange-300",
  java: "bg-red-500/20 text-red-300",
  html: "bg-pink-500/20 text-pink-300",
};

export default function DashboardPage() {
  const { user, sessions, createSession, deleteSession } = useApp();
  const [, navigate] = useLocation();
  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [isPublic, setIsPublic] = useState(true);
  const [filter, setFilter] = useState<"all" | "mine" | "public">("all");

  const mySessions = sessions.filter((s) => s.ownerId === user?.id);
  const publicSessions = sessions.filter((s) => s.isPublic && s.ownerId !== user?.id);

  const filtered = filter === "mine" ? mySessions : filter === "public" ? publicSessions : sessions;

  const handleCreate = () => {
    if (!title.trim()) return;
    const session = createSession({ title: title.trim(), description, language, isPublic });
    setShowCreate(false);
    setTitle("");
    setDescription("");
    navigate(`/session/${session.id}`);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Delete this session?")) deleteSession(id);
  };

  const stats = [
    { label: "My sessions", value: mySessions.length, icon: <Code2 size={18} className="text-blue-400" /> },
    { label: "Total sessions", value: sessions.length, icon: <LayoutDashboard size={18} className="text-emerald-400" /> },
    { label: "Public sessions", value: sessions.filter(s => s.isPublic).length, icon: <Globe size={18} className="text-violet-400" /> },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-8 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Welcome, {user?.displayName || user?.username}
            </h1>
            <p className="text-muted-foreground mt-1">Manage your sessions and collaborations.</p>
          </div>
          <Button onClick={() => setShowCreate(true)} className="bg-blue-600 hover:bg-blue-500 text-white gap-2">
            <Plus size={16} /> New Session
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          {stats.map((s) => (
            <Card key={s.label} className="bg-card border-border">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">{s.icon}</div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{s.value}</p>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex gap-2 mb-5">
          {(["all", "mine", "public"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                filter === f
                  ? "bg-blue-600 text-white"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {f === "all" ? "All" : f === "mine" ? "My Sessions" : "Public"}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <Code2 size={40} className="text-muted-foreground mb-4" />
            <p className="text-lg font-medium text-foreground">No sessions yet</p>
            <p className="text-muted-foreground mt-1">Create a new session to get started.</p>
            <Button onClick={() => setShowCreate(true)} className="mt-5 bg-blue-600 hover:bg-blue-500 text-white gap-2">
              <Plus size={16} /> Create your first session
            </Button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((session) => (
              <Card
                key={session.id}
                onClick={() => navigate(`/session/${session.id}`)}
                className="bg-card border-border cursor-pointer hover:border-blue-500/50 transition group"
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base text-foreground group-hover:text-blue-400 transition leading-tight">
                      {session.title}
                    </CardTitle>
                    {session.isPublic
                      ? <Globe size={14} className="text-muted-foreground shrink-0 mt-0.5" />
                      : <Lock size={14} className="text-muted-foreground shrink-0 mt-0.5" />
                    }
                  </div>
                  {session.description && (
                    <p className="text-xs text-muted-foreground line-clamp-2">{session.description}</p>
                  )}
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-2 flex-wrap">
                      <Badge className={`text-xs ${LANG_COLORS[session.language] ?? "bg-muted text-muted-foreground"}`}>
                        {LANGUAGES.find(l => l.value === session.language)?.label ?? session.language}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Users size={11} /> {session.ownerName}</span>
                      {session.ownerId === user?.id && (
                        <button
                          onClick={(e) => handleDelete(session.id, e)}
                          className="text-muted-foreground hover:text-destructive transition"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-3">
                    <Clock size={11} />
                    <span>{new Date(session.updatedAt).toLocaleDateString()}</span>
                    <span className="ml-auto flex items-center gap-1 text-blue-400">
                      <Play size={11} /> Open
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent className="bg-card border-border text-foreground max-w-md">
          <DialogHeader>
            <DialogTitle>New Coding Session</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="space-y-1">
              <label className="text-sm font-medium">Session title *</label>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="My Awesome Project"
                className="bg-background border-border"
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Description</label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What are you building?"
                className="bg-background border-border min-h-20 resize-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">Language</label>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="bg-background border-border">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {LANGUAGES.map((l) => (
                    <SelectItem key={l.value} value={l.value}>{l.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPublic(!isPublic)}
                className={`relative w-10 h-5 rounded-full transition ${isPublic ? "bg-blue-600" : "bg-muted"}`}
              >
                <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${isPublic ? "left-5" : "left-0.5"}`} />
              </button>
              <span className="text-sm text-muted-foreground">
                {isPublic ? "Public — anyone can find this session" : "Private — only you can access"}
              </span>
            </div>
            <div className="flex gap-3 pt-2">
              <Button variant="outline" onClick={() => setShowCreate(false)} className="flex-1 border-border">
                Cancel
              </Button>
              <Button onClick={handleCreate} disabled={!title.trim()} className="flex-1 bg-blue-600 hover:bg-blue-500 text-white">
                Create & Open
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
