import { useLocation } from "wouter";
import { useApp } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Code2, MessageSquare, Globe, Trash2, ShieldAlert } from "lucide-react";

export default function AdminPage() {
  const { user, users, sessions, messages, deleteUser, deleteSession } = useApp();
  const [, navigate] = useLocation();

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <ShieldAlert size={48} className="text-destructive mx-auto mb-4" />
          <p className="text-xl font-semibold text-foreground">Access Denied</p>
          <p className="text-muted-foreground mt-1">You need admin privileges to view this page.</p>
          <Button className="mt-4 bg-blue-600 text-white" onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  const stats = [
    { label: "Total Users", value: users.length, icon: <Users size={18} className="text-blue-400" />, color: "text-blue-400" },
    { label: "Total Sessions", value: sessions.length, icon: <Code2 size={18} className="text-emerald-400" />, color: "text-emerald-400" },
    { label: "Total Messages", value: messages.length, icon: <MessageSquare size={18} className="text-violet-400" />, color: "text-violet-400" },
    { label: "Public Sessions", value: sessions.filter(s => s.isPublic).length, icon: <Globe size={18} className="text-orange-400" />, color: "text-orange-400" },
  ];

  const handleDeleteUser = (id: string) => {
    if (id === user.id) return;
    if (confirm("Delete this user and all their sessions?")) deleteUser(id);
  };

  const handleDeleteSession = (id: string) => {
    if (confirm("Delete this session?")) deleteSession(id);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-8 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-9 h-9 rounded-lg bg-orange-500/20 flex items-center justify-center">
            <ShieldAlert size={18} className="text-orange-400" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-muted-foreground text-sm">Manage users, sessions, and platform content.</p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <Card key={s.label} className="bg-card border-border">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">{s.icon}</div>
                <div>
                  <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Users size={16} /> All Users ({users.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {users.map((u) => (
                  <div key={u.id} className="flex items-center justify-between gap-3 rounded-lg bg-muted/30 px-3 py-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold text-white shrink-0">
                        {u.username[0].toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{u.displayName || u.username}</p>
                        <p className="text-xs text-muted-foreground truncate">{u.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Badge className={`text-xs ${u.role === "admin" ? "bg-orange-500/20 text-orange-300" : "bg-blue-500/20 text-blue-300"}`}>
                        {u.role}
                      </Badge>
                      {u.id !== user.id && (
                        <button
                          onClick={() => handleDeleteUser(u.id)}
                          className="text-muted-foreground hover:text-destructive transition"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Code2 size={16} /> All Sessions ({sessions.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {sessions.map((s) => (
                  <div key={s.id} className="flex items-center justify-between gap-3 rounded-lg bg-muted/30 px-3 py-2">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{s.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {s.ownerName} · {s.language} · {s.isPublic ? "Public" : "Private"}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => navigate(`/session/${s.id}`)}
                        className="text-xs text-blue-400 hover:underline"
                      >
                        Open
                      </button>
                      <button
                        onClick={() => handleDeleteSession(s.id)}
                        className="text-muted-foreground hover:text-destructive transition"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
