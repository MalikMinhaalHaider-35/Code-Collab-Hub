import { useLocation } from "wouter";
import { useApp } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Code2, LayoutDashboard, User, ShieldAlert, LogOut } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useApp();
  const [location, navigate] = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: <LayoutDashboard size={14} /> },
    { href: "/profile", label: "Profile", icon: <User size={14} /> },
    ...(user?.role === "admin" ? [{ href: "/admin", label: "Admin", icon: <ShieldAlert size={14} /> }] : []),
  ];

  return (
    <nav className="h-14 border-b border-border bg-card/80 backdrop-blur sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 h-full flex items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 font-bold text-foreground hover:text-blue-400 transition"
          >
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
              <Code2 size={14} className="text-white" />
            </div>
            CollabCoder
          </button>

          <div className="hidden sm:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => navigate(item.href)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition ${
                  location === item.href
                    ? "bg-blue-600/20 text-blue-400 font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold text-white">
              {(user?.displayName || user?.username || "?")[0].toUpperCase()}
            </div>
            <div className="hidden sm:block">
              <p className="text-xs font-medium text-foreground leading-tight">
                {user?.displayName || user?.username}
              </p>
              {user?.role === "admin" && (
                <Badge className="text-[10px] h-4 bg-orange-500/20 text-orange-300 px-1.5">admin</Badge>
              )}
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="text-muted-foreground hover:text-foreground gap-1 h-8"
          >
            <LogOut size={14} /> <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </div>
    </nav>
  );
}
