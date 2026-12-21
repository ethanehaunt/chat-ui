# Chat UI

WhatsApp-style chat frontend built with React 19, TypeScript, Vite, Tailwind CSS, and Zustand. Runs as a **web app** in the browser or as a **native desktop app** via Tauri.

## Quick start — web

```bash
npm install
cp .env.example .env
npm run dev
```

The app runs at `http://localhost:5173`. Requires the backend services running (auth-service, user-service, messaging-service, presence-service, api-gateway).

## Quick start — desktop app (Tauri)

### Prerequisites

- [Rust](https://rustup.rs/) — `curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh`
- Linux: `sudo apt install libwebkit2gtk-4.1-dev libappindicator3-dev librsvg2-dev patchelf`
- Mac: Xcode command line tools — `xcode-select --install`

### Run in development

```bash
npm install
npm run desktop:dev
```

Opens the app as a native window. Hot-reloads on code changes (Vite dev server runs inside).

### Build for distribution

```bash
npm run desktop:build
```

Produces:
- **Linux:** `.deb` and `.AppImage` in `src-tauri/target/release/bundle/`
- **Mac:** `.dmg` in `src-tauri/target/release/bundle/`
- **Windows:** `.exe` / `.msi` in `src-tauri/target/release/bundle/`

## Environment variables

Copy `.env.example` to `.env` and edit as needed:

```
VITE_API_URL=http://localhost:4000
VITE_WS_URL=http://localhost:4003
```

## Build — web only

```bash
npm run build      # outputs to dist/
npm run preview    # preview production build
```

## Project structure

```
src/
├── components/     Self-contained component modules (own styles + barrel export)
├── pages/          Route-level page components
├── hooks/          Custom React hooks (socket, auth, contacts, messages, presence)
├── stores/         Zustand state stores (auth, chat, presence)
├── services/       API (axios), socket.io-client, crypto (E2EE placeholder)
├── constants/      App-wide constants, config, event names
├── types/          TypeScript type definitions
├── utils/          Shared utilities (time formatting, initials, logger)
└── styles/         Global CSS and CSS variables

src-tauri/          Tauri desktop wrapper (auto-generated Rust — you don't edit this)
├── src/            Rust entry point
├── Cargo.toml      Rust dependencies
├── tauri.conf.json App config (window size, title, build paths, bundling)
└── icons/          App icons for each platform
```

## Scripts

| Command | What it does |
|---------|-------------|
| `npm run dev` | Start Vite dev server (web only) |
| `npm run build` | Build production web bundle |
| `npm run desktop:dev` | Start desktop app with hot reload |
| `npm run desktop:build` | Build native desktop installer |
| `npm run lint` | Run ESLint |

## Tech stack

| Layer | Choice |
|-------|--------|
| UI framework | React 19 + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS + shadcn/ui components |
| State | Zustand |
| Routing | React Router 7 |
| Real-time | socket.io-client |
| Desktop | Tauri 2.0 |
| E2EE | libsignal-protocol-javascript (placeholder wired) |
