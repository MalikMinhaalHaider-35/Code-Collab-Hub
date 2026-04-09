# CollabCoder

A real-time collaborative code editor platform — like Google Docs, but for code.

---

## Features

- **Multi-language code editor** — JavaScript, TypeScript, Python, C++, Go, Rust, Java, HTML/CSS
- **Session management** — Create, edit, share, and delete coding sessions
- **Live chat** — Built-in chat sidebar per session
- **User authentication** — Signup, login, and session persistence
- **Profile management** — Edit display name, bio, and avatar
- **Session sharing** — Share a session link with anyone
- **Public & private sessions** — Control who can discover your session
- **Admin dashboard** — Manage all users and sessions from one place

---

## Getting Started

### Default Admin Account

```
Email:    admin@collabcoder.app
Password: admin123
```

### Create a new account

Go to `/signup` and fill in your username, email, and password. You will be redirected to the dashboard immediately after.

---

## Usage

### Dashboard

After logging in, you land on the dashboard where you can:

- **Create a session** — Click "New Session", choose a language, title, and visibility
- **Filter sessions** — Switch between All, My Sessions, and Public tabs
- **Open a session** — Click any card to open the editor
- **Delete a session** — Click the trash icon (only on sessions you own)

### Code Editor

- **Tab** — Inserts 2-space indentation
- **Ctrl + S** (or Cmd + S) — Saves your code
- **Language selector** — Change the language from the top bar (owners only)
- **Share link** — Copy a direct link to the session

### Chat

The chat panel is on the right side of the editor. Click the header to collapse or expand it. All collaborators in the same session see the same chat history.

### Profile

Edit your display name, bio, and avatar URL from the Profile page. Your username and email cannot be changed after signup.

### Admin

If you are logged in as an admin, an "Admin" link appears in the navbar. From there you can:

- View all registered users
- Delete any user (and their sessions)
- View, open, or delete any session on the platform

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite |
| Styling | Tailwind CSS v4 |
| Routing | Wouter |
| State | React Context + localStorage |
| UI Components | Radix UI + shadcn/ui |
| Icons | Lucide React |
| Package manager | pnpm (monorepo) |

---

## Data Storage

All data is stored in the browser's `localStorage`. No external database or paid services are used. Data persists across sessions on the same device and browser.

| Key | Contents |
|---|---|
| `cc_users` | All registered users |
| `cc_passwords` | Hashed-equivalent password map |
| `cc_sessions` | All coding sessions |
| `cc_messages` | All chat messages |
| `cc_current_user` | Currently logged-in user ID |

---

## Project Structure

```
artifacts/collab-coder/src/
├── App.tsx                  # Root router
├── context/
│   └── AppContext.tsx        # Global state (auth, sessions, chat)
├── pages/
│   ├── LoginPage.tsx
│   ├── SignupPage.tsx
│   ├── DashboardPage.tsx
│   ├── SessionPage.tsx       # Code editor + chat
│   ├── ProfilePage.tsx
│   └── AdminPage.tsx
├── components/
│   └── Navbar.tsx
└── index.css
```

---

## Local Development

```bash
# Install dependencies
pnpm install

# Run the frontend
pnpm --filter @workspace/collab-coder run dev

# Run the API server
pnpm --filter @workspace/api-server run dev
```

---

## License

MIT
