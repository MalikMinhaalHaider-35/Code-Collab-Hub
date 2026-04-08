import { useState } from "react";
import { useApp } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, User, Mail, AtSign } from "lucide-react";

export default function ProfilePage() {
  const { user, updateProfile, sessions } = useApp();
  const [displayName, setDisplayName] = useState(user?.displayName ?? "");
  const [bio, setBio] = useState(user?.bio ?? "");
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl ?? "");
  const [saved, setSaved] = useState(false);

  if (!user) return null;

  const mySessions = sessions.filter((s) => s.ownerId === user.id);

  const handleSave = () => {
    updateProfile({ displayName: displayName || user.username, bio, avatarUrl });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-8 lg:px-8">
        <h1 className="text-2xl font-bold text-foreground mb-6">Profile Settings</h1>

        <div className="grid gap-6">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Your profile</CardTitle>
              <CardDescription>This is how others will see you on CollabCoder.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-2xl font-bold text-white overflow-hidden">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover" onError={() => setAvatarUrl("")} />
                  ) : (
                    (displayName || user.username)[0].toUpperCase()
                  )}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{displayName || user.username}</p>
                  <p className="text-sm text-muted-foreground">@{user.username}</p>
                  <Badge className={`mt-1 text-xs ${user.role === "admin" ? "bg-orange-500/20 text-orange-300" : "bg-blue-500/20 text-blue-300"}`}>
                    {user.role}
                  </Badge>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <label className="text-sm font-medium flex items-center gap-1.5 text-foreground">
                    <User size={13} /> Display name
                  </label>
                  <Input
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder={user.username}
                    className="bg-background border-border"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium flex items-center gap-1.5 text-foreground">
                    <AtSign size={13} /> Username
                  </label>
                  <Input value={user.username} disabled className="bg-muted border-border opacity-60" />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium flex items-center gap-1.5 text-foreground">
                  <Mail size={13} /> Email
                </label>
                <Input value={user.email} disabled className="bg-muted border-border opacity-60" />
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-foreground">Bio</label>
                <Textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell others about yourself..."
                  className="bg-background border-border min-h-24 resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-foreground">Avatar URL</label>
                <Input
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                  placeholder="https://example.com/avatar.jpg"
                  className="bg-background border-border"
                />
                <p className="text-xs text-muted-foreground">Paste a URL to a public image</p>
              </div>

              <Button onClick={handleSave} className={`gap-2 ${saved ? "bg-emerald-600 hover:bg-emerald-500" : "bg-blue-600 hover:bg-blue-500"} text-white`}>
                {saved ? <><Check size={15} /> Saved!</> : "Save profile"}
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>Activity</CardTitle>
              <CardDescription>Your sessions and contributions.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-muted/40 rounded-xl p-4">
                  <p className="text-2xl font-bold text-foreground">{mySessions.length}</p>
                  <p className="text-sm text-muted-foreground">Sessions created</p>
                </div>
                <div className="bg-muted/40 rounded-xl p-4">
                  <p className="text-2xl font-bold text-foreground">
                    {mySessions.filter(s => s.isPublic).length}
                  </p>
                  <p className="text-sm text-muted-foreground">Public sessions</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                Member since {new Date(user.createdAt).toLocaleDateString()}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
