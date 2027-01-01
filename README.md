# Kanban Project Manager

A simple, lightweight Kanban project management desktop app built with Electron. No accounts, no cloud, no dependencies — just a local task board that works offline.

## Features

- **Three Columns**: To do, Doing, Done
- **Full Task CRUD**: Add, edit, delete tasks
- **Drag & Drop**: Move tasks between columns naturally
- **Due Dates**: Set deadlines with date picker
- **Labels**: Categorize tasks (Bug, Feature, Chore, etc.)
- **Local Persistence**: All data saved automatically to localStorage
- **Portable**: Single executable, no installation required
- **Privacy-First**: No accounts, no telemetry, no network calls (except Tailwind CDN on first load)

## Quick Start

### Download (Recommended)
1. Download the latest `Kanban-Portable-<version>.exe` from [Releases](https://github.com/yashvardhanpandey11-maker/Kaban-Project-Tracker/releases)
2. Run it — no installation needed

### Run from Source
```bash
# Clone the repo
git clone https://github.com/yashvardhanpandey11-maker/Kaban-Project-Tracker.git
cd Kaban-Project-Tracker

# Install dependencies
npm install

# Run in development mode
npm run dev

# Build portable executable
npm run build
```

## Usage

1. Click **+ Add Task** to create a new task
2. Fill in:
   - **Title** (required)
   - **Description** (optional)
   - **Due Date** (required)
   - **Label** (required, e.g., "Bug", "Feature", "Chore")
   - **Status** (To do / Doing / Done)
3. Click **Save**
4. Drag tasks between columns to change status
5. Click **Edit** on any task to modify it
6. Click **Delete** to remove a task (with confirmation)

All data persists automatically — close and reopen anytime.

## Screenshots

![Kanban Board](assets/screenshot.png)

## Tech Stack

- **Framework**: Electron 30
- **UI**: Vanilla HTML/CSS/JS with Tailwind CSS (via CDN)
- **Storage**: localStorage (browser persistence)
- **Drag & Drop**: Native HTML5 API
- **Security**: Content Security Policy, context isolation, sandbox enabled

## Project Structure

```
kanban-desktop/
├── index.html        # Main app (UI + logic)
├── main.js           # Electron main process
├── preload.js        # Secure IPC bridge
├── assets/
│   ├── icon.svg      # App icon (source)
│   ├── icon.ico      # Windows icon (multi-size)
│   └── icon.png      # PNG icon
├── package.json
├── .gitignore
└── README.md
```

## Building

```bash
# Build portable .exe (Windows)
npm run build

# Output: dist/win-unpacked/Kanban Project Manager.exe
# Also creates: dist/Kanban-Portable-<version>.exe
```

**Requirements**: Node.js 18+, Windows/macOS/Linux for building (Windows target shown)

## Known Issues

- **GPU warnings on startup**: Electron shows console errors about GPU cache on Windows — UI works fine
- **Tailwind CDN**: Loads from `cdn.jsdelivr.net` on first run (cached after)
- **Unsigned**: No code signing — Windows SmartScreen warns on first run

## License

MIT — Free for personal and commercial use. See [LICENSE](LICENSE) for details.

## Contributing

PRs welcome! Please:
1. Fork the repo
2. Create a feature branch
3. Make minimal, focused changes
4. Test manually (no test suite yet)
5. Submit PR

---

**Built for simplicity** — no frameworks, no build steps, no complexity. Just a task board that works.