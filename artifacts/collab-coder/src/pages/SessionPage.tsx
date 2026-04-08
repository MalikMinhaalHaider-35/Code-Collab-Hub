import { useState, useRef, useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  ArrowLeft, Send, Save, Copy, Check, Globe, Lock,
  MessageSquare, Code2, Users, ChevronDown, ChevronUp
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

const AVATAR_COLORS = [
  "bg-blue-500", "bg-emerald-500", "bg-violet-500",
  "bg-orange-500", "bg-pink-500", "bg-cyan-500",
];

export default function SessionPage() {
  const { id } = useParams<{ id: string }>();
  const { user, getSession, updateSession, sendMessage, getMessages } = useApp();
  const [, navigate] = useLocation();

  const session = getSession(id);
  const [code, setCode] = useState(session?.code ?? "");
  const [chatInput, setChatInput] = useState("");
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showChat, setShowChat] = useState(true);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const messages = getMessages(id);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!session) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Code2 size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-xl font-semibold text-foreground">Session not found</p>
          <Button className="mt-4 bg-blue-600 text-white" onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  const isOwner = session.ownerId === user?.id;

  const handleSave = () => {
    updateSession(id, { code });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleCopy = () => {
    const shareUrl = `${window.location.origin}/session/${id}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    sendMessage(id, chatInput.trim());
    setChatInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const ta = e.currentTarget;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const newCode = code.substring(0, start) + "  " + code.substring(end);
      setCode(newCode);
      setTimeout(() => {
        ta.selectionStart = ta.selectionEnd = start + 2;
      }, 0);
    }
    if ((e.ctrlKey || e.metaKey) && e.key === "s") {
      e.preventDefault();
      handleSave();
    }
  };

  const avatarColor = (username: string) =>
    AVATAR_COLORS[username.charCodeAt(0) % AVATAR_COLORS.length];

  return (
    <div className="h-screen bg-background flex flex-col">
      <div className="h-12 border-b border-border flex items-center justify-between px-4 gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-muted-foreground hover:text-foreground transition flex items-center gap-1 text-sm"
          >
            <ArrowLeft size={15} /> Dashboard
          </button>
          <span className="text-border">|</span>
          <span className="text-sm font-medium text-foreground truncate max-w-48">{session.title}</span>
          <Badge className={`text-xs ${LANG_COLORS[session.language] ?? "bg-muted text-muted-foreground"}`}>
            {LANGUAGES.find(l => l.value === session.language)?.label ?? session.language}
          </Badge>
          {session.isPublic
            ? <Globe size={13} className="text-muted-foreground" />
            : <Lock size={13} className="text-muted-foreground" />
          }
        </div>

        <div className="flex items-center gap-2">
          {isOwner && (
            <Select
              value={session.language}
              onValueChange={(val) => updateSession(id, { language: val })}
            >
              <SelectTrigger className="h-7 text-xs bg-muted border-border w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                {LANGUAGES.map((l) => (
                  <SelectItem key={l.value} value={l.value} className="text-xs">{l.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          <Button
            size="sm"
            variant="outline"
            className="h-7 text-xs border-border gap-1"
            onClick={handleCopy}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? "Copied!" : "Share link"}
          </Button>
          <Button
            size="sm"
            className="h-7 text-xs bg-blue-600 hover:bg-blue-500 text-white gap-1"
            onClick={handleSave}
          >
            {saved ? <Check size={12} /> : <Save size={12} />}
            {saved ? "Saved!" : "Save"}
          </Button>
          <div className="flex items-center gap-1 ml-1">
            <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-xs text-white font-bold">
              {(user?.displayName || user?.username || "?")[0].toUpperCase()}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-1.5 bg-muted/30 border-b border-border text-xs text-muted-foreground">
            <Code2 size={12} />
            <span>main.{session.language === "typescript" ? "ts" : session.language === "python" ? "py" : session.language === "cpp" ? "cpp" : session.language === "go" ? "go" : session.language === "rust" ? "rs" : "js"}</span>
            <span className="ml-auto">Ctrl+S to save · Tab for indent</span>
          </div>
          <div className="flex flex-1 overflow-hidden">
            <div className="w-10 bg-muted/20 flex flex-col pt-2 text-xs text-muted-foreground/50 font-mono select-none border-r border-border overflow-hidden">
              {code.split("\n").map((_, i) => (
                <div key={i} className="px-2 text-right leading-[1.6] text-[11px]">{i + 1}</div>
              ))}
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              className="flex-1 bg-background text-foreground p-3 code-editor resize-none overflow-auto focus:outline-none text-sm leading-[1.6]"
              placeholder="// Start coding here..."
            />
          </div>
        </div>

        <div className={`border-l border-border flex flex-col bg-card transition-all duration-200 ${showChat ? "w-72" : "w-10"}`}>
          <div
            className="h-10 flex items-center justify-between px-3 border-b border-border cursor-pointer select-none hover:bg-muted/30 transition"
            onClick={() => setShowChat(!showChat)}
          >
            {showChat ? (
              <>
                <span className="text-xs font-medium text-foreground flex items-center gap-2">
                  <MessageSquare size={13} /> Chat
                  {messages.length > 0 && (
                    <span className="bg-blue-600 text-white text-xs rounded-full px-1.5">{messages.length}</span>
                  )}
                </span>
                <ChevronDown size={14} className="text-muted-foreground" />
              </>
            ) : (
              <MessageSquare size={14} className="text-muted-foreground mx-auto" />
            )}
          </div>

          {showChat && (
            <>
              <div className="flex-1 overflow-y-auto p-3 space-y-3">
                {messages.length === 0 ? (
                  <p className="text-xs text-muted-foreground text-center pt-4">No messages yet. Say hi!</p>
                ) : (
                  messages.map((msg) => (
                    <div key={msg.id} className="flex gap-2">
                      <div className={`w-6 h-6 rounded-full ${avatarColor(msg.username)} flex items-center justify-center text-xs text-white font-bold shrink-0 mt-0.5`}>
                        {msg.username[0].toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="text-xs font-medium text-foreground">{msg.username}</span>
                          <span className="text-[10px] text-muted-foreground">
                            {new Date(msg.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5 break-words">{msg.content}</p>
                      </div>
                    </div>
                  ))
                )}
                <div ref={chatEndRef} />
              </div>

              <form onSubmit={handleSendMessage} className="p-3 border-t border-border flex gap-2">
                <Input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Message..."
                  className="text-xs h-8 bg-background border-border flex-1"
                />
                <Button type="submit" size="sm" className="h-8 px-3 bg-blue-600 hover:bg-blue-500 text-white">
                  <Send size={12} />
                </Button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
