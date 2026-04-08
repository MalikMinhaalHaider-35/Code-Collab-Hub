import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export interface User {
  id: string;
  username: string;
  email: string;
  displayName: string;
  bio: string;
  avatarUrl: string;
  role: "admin" | "user";
  createdAt: string;
}

export interface Session {
  id: string;
  title: string;
  description: string;
  language: string;
  code: string;
  ownerId: string;
  ownerName: string;
  isPublic: boolean;
  shareToken: string;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  sessionId: string;
  userId: string;
  username: string;
  content: string;
  createdAt: string;
}

interface AppContextType {
  user: User | null;
  users: User[];
  sessions: Session[];
  messages: Message[];
  login: (email: string, password: string) => { ok: boolean; error?: string };
  signup: (username: string, email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  createSession: (data: Pick<Session, "title" | "description" | "language" | "isPublic">) => Session;
  updateSession: (id: string, data: Partial<Session>) => void;
  deleteSession: (id: string) => void;
  getSession: (id: string) => Session | undefined;
  sendMessage: (sessionId: string, content: string) => void;
  getMessages: (sessionId: string) => Message[];
  deleteUser: (id: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

const STORAGE_KEYS = {
  users: "cc_users",
  sessions: "cc_sessions",
  messages: "cc_messages",
  currentUser: "cc_current_user",
  passwords: "cc_passwords",
};

function generateId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function generateShareToken() {
  return Math.random().toString(36).slice(2, 10).toUpperCase();
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

const DEFAULT_ADMIN: User = {
  id: "admin-001",
  username: "admin",
  email: "admin@collabcoder.app",
  displayName: "Admin",
  bio: "Platform administrator",
  avatarUrl: "",
  role: "admin",
  createdAt: new Date().toISOString(),
};

const STARTER_SESSIONS: Session[] = [
  {
    id: "sess-001",
    title: "JavaScript Playground",
    description: "A shared JS workspace for quick experiments",
    language: "javascript",
    code: `// Welcome to CollabCoder!\nfunction greet(name) {\n  return \`Hello, \${name}!\`;\n}\n\nconsole.log(greet("World"));`,
    ownerId: "admin-001",
    ownerName: "admin",
    isPublic: true,
    shareToken: "JSPG001",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "sess-002",
    title: "Python Data Script",
    description: "Analyze data with Python",
    language: "python",
    code: `# Python Playground\ndef calculate_average(numbers):\n    return sum(numbers) / len(numbers)\n\ndata = [10, 20, 30, 40, 50]\nprint(f"Average: {calculate_average(data)}")`,
    ownerId: "admin-001",
    ownerName: "admin",
    isPublic: true,
    shareToken: "PYDT002",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "sess-003",
    title: "TypeScript API",
    description: "Build a REST API with TypeScript",
    language: "typescript",
    code: `interface User {\n  id: number;\n  name: string;\n  email: string;\n}\n\nconst getUser = async (id: number): Promise<User> => {\n  const res = await fetch(\`/api/users/\${id}\`);\n  return res.json();\n};`,
    ownerId: "admin-001",
    ownerName: "admin",
    isPublic: true,
    shareToken: "TSAPI003",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(() => {
    const stored = loadFromStorage<User[]>(STORAGE_KEYS.users, []);
    if (!stored.find((u) => u.id === "admin-001")) {
      const withAdmin = [DEFAULT_ADMIN, ...stored];
      saveToStorage(STORAGE_KEYS.users, withAdmin);
      return withAdmin;
    }
    return stored;
  });

  const [passwords, setPasswords] = useState<Record<string, string>>(() => {
    const stored = loadFromStorage<Record<string, string>>(STORAGE_KEYS.passwords, {});
    if (!stored["admin-001"]) {
      const updated = { ...stored, "admin-001": "admin123" };
      saveToStorage(STORAGE_KEYS.passwords, updated);
      return updated;
    }
    return stored;
  });

  const [sessions, setSessions] = useState<Session[]>(() => {
    const stored = loadFromStorage<Session[]>(STORAGE_KEYS.sessions, []);
    if (stored.length === 0) {
      saveToStorage(STORAGE_KEYS.sessions, STARTER_SESSIONS);
      return STARTER_SESSIONS;
    }
    return stored;
  });

  const [messages, setMessages] = useState<Message[]>(() =>
    loadFromStorage<Message[]>(STORAGE_KEYS.messages, [])
  );

  const [user, setUser] = useState<User | null>(() => {
    const id = localStorage.getItem(STORAGE_KEYS.currentUser);
    if (!id) return null;
    return loadFromStorage<User[]>(STORAGE_KEYS.users, []).find((u) => u.id === id) ?? null;
  });

  useEffect(() => { saveToStorage(STORAGE_KEYS.users, users); }, [users]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.sessions, sessions); }, [sessions]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.messages, messages); }, [messages]);
  useEffect(() => { saveToStorage(STORAGE_KEYS.passwords, passwords); }, [passwords]);

  const login = (email: string, password: string) => {
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!found) return { ok: false, error: "No account found with this email." };
    if (passwords[found.id] !== password) return { ok: false, error: "Incorrect password." };
    setUser(found);
    localStorage.setItem(STORAGE_KEYS.currentUser, found.id);
    return { ok: true };
  };

  const signup = (username: string, email: string, password: string) => {
    if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: "An account with this email already exists." };
    }
    if (users.find((u) => u.username.toLowerCase() === username.toLowerCase())) {
      return { ok: false, error: "This username is taken." };
    }
    const newUser: User = {
      id: generateId(),
      username,
      email,
      displayName: username,
      bio: "",
      avatarUrl: "",
      role: "user",
      createdAt: new Date().toISOString(),
    };
    setUsers((prev) => [...prev, newUser]);
    setPasswords((prev) => ({ ...prev, [newUser.id]: password }));
    setUser(newUser);
    localStorage.setItem(STORAGE_KEYS.currentUser, newUser.id);
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEYS.currentUser);
  };

  const updateProfile = (data: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    setUsers((prev) => prev.map((u) => (u.id === user.id ? updated : u)));
    localStorage.setItem(STORAGE_KEYS.currentUser, updated.id);
  };

  const createSession = (data: Pick<Session, "title" | "description" | "language" | "isPublic">) => {
    if (!user) throw new Error("Not logged in");
    const newSession: Session = {
      id: generateId(),
      ...data,
      code: `// ${data.title}\n// Language: ${data.language}\n\n`,
      ownerId: user.id,
      ownerName: user.username,
      shareToken: generateShareToken(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setSessions((prev) => [newSession, ...prev]);
    return newSession;
  };

  const updateSession = (id: string, data: Partial<Session>) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...data, updatedAt: new Date().toISOString() } : s))
    );
  };

  const deleteSession = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
  };

  const getSession = (id: string) => sessions.find((s) => s.id === id);

  const sendMessage = (sessionId: string, content: string) => {
    if (!user) return;
    const msg: Message = {
      id: generateId(),
      sessionId,
      userId: user.id,
      username: user.displayName || user.username,
      content,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, msg]);
  };

  const getMessages = (sessionId: string) => messages.filter((m) => m.sessionId === sessionId);

  const deleteUser = (id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    setSessions((prev) => prev.filter((s) => s.ownerId !== id));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        users,
        sessions,
        messages,
        login,
        signup,
        logout,
        updateProfile,
        createSession,
        updateSession,
        deleteSession,
        getSession,
        sendMessage,
        getMessages,
        deleteUser,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
