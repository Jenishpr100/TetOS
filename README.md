# Vibe coded
- An update by claude because chat GPT wasn not enough.
- The following statement is by claude as well:


# TetOS 2.0

A full desktop environment that runs entirely inside a single HTML file — no install, no server, no build step. Open `tetos.html` in a browser and it boots.

Everything lives in memory for the session (files, wallpaper, open windows). Refreshing the page resets it, since TetOS deliberately avoids browser storage — nothing is written to your disk or synced anywhere.

---

## Getting started

1. Double-click `tetos.html` (or open it via File → Open in your browser).
2. Wait for the boot screen, then click anywhere on the lock screen to get in.
3. Double-click a desktop icon, or click **Start** in the bottom-left to launch anything.

---

## Window basics

| Action | How |
|---|---|
| Move a window | Drag its title bar |
| Resize | Drag the bottom-right corner |
| Maximize | ⬜ button, or double-click the title bar |
| Minimize | 🗕 button — reopen from the taskbar |
| Close | ✖ button |
| Switch apps | Click their button in the taskbar, or click the window |
| Close focused window | `Alt + F4` |
| Open Terminal fast | `Ctrl + Alt + T` |
| Right-click the desktop | New folder, wallpaper, refresh, open Terminal here |

---

## Apps

- **Files** — a real virtual file system. Navigate folders, create/rename/delete/copy files and folders, and open text files (in Notes) or images (in Photos) with a double-click. Right-click any item for more options.
- **Browser** — tabbed browsing with back/forward/reload/home and an address bar that searches DuckDuckGo if you don't type a URL. Some sites (banks, Google, most social media) block being embedded in other pages — that's a security setting on their end, not a TetOS limitation — so those show a fallback with an "open in a real tab" button instead.
- **Notes** — a simple text editor that saves directly into the file system.
- **Terminal** — a shell over the same file system as the Files app. Full command list below.
- **VM Sandbox** — write HTML, CSS, and JS in three tabs and hit **Run** to execute it live in a sandboxed `<iframe>` (`sandbox="allow-scripts"`), with its own console output panel. It's an actual isolated mini-runtime, not a simulation — nothing it runs can touch the rest of TetOS. Save your project straight into `Projects/`.
- **Paint** — freehand canvas drawing with color and brush size, save as a PNG into `Pictures/`.
- **Calculator** — standard four-function calculator.
- **Music** — drag in your own audio files and it builds a playlist with play/pause/next/prev.
- **Photos** — a gallery of anything saved into `Pictures/` (via Paint, uploads, or the file system), with a fullscreen viewer.
- **Task Manager** — shows which apps are running with a live (simulated) CPU/RAM graph, and lets you force-close anything.
- **Settings** — 6 wallpaper themes, 6 accent colors, custom wallpaper upload, and a full file-system reset.

---

## Terminal guide

Run `sudo help` inside the Terminal for the in-app version of this list.

### System info
| Command | What it does |
|---|---|
| `date` / `time` | Current date / time |
| `whoami` | Prints your username |
| `hostname` | Prints the machine name |
| `uptime` | Seconds since the shell started |
| `history` | Your command history |
| `neofetch` | ASCII system summary |
| `ps` | Lists currently open apps |

### Files & navigation
| Command | What it does |
|---|---|
| `ls [-l]` | List the current directory |
| `cd <dir>` | Change directory (`cd ..`, `cd ~`, `cd /path` all work) |
| `pwd` | Print working directory |
| `cat <file>` | Print a file's contents |
| `mkdir <dir>` | Create a folder |
| `touch <file>` | Create an empty file |
| `rm <path>` / `rmdir <path>` | Delete a file or folder |
| `mv <src> <destFolder>` | Move something |
| `cp <src> <newName>` | Copy something |
| `tree` | Show the folder tree from your current location |
| `find <name>` | Search the whole file system by name |
| `edit <file>` | Open a file in the Notes app |
| `write <file> <text>` | Append a line of text to a file |

Tab-completion and ↑ / ↓ command history both work in the input.

### Fun & utility
| Command | What it does |
|---|---|
| `echo <text>` | Print text |
| `calc <expr>` | Evaluate math, e.g. `calc 12*7` |
| `cowsay <text>` | ASCII cow says your text |
| `banner <text>` | Big text banner |
| `fortune` | Random fortune-cookie line |
| `teto` | 099 |
| `matrix` | Fullscreen falling-code effect — click it or wait it out |

### Apps & system control
| Command | What it does |
|---|---|
| `apps` | Lists every app ID |
| `open <app>` | Launches an app, e.g. `open paint` |
| `openurl <url>` | Opens the Browser to a URL |
| `kill <app>` | Force-closes an app |
| `theme <name>` | Switches theme (`teto-classic`, `teto-dark`, `teto-sky`, `teto-glitch`, `teto-mint`, `teto-sunset`) |
| `accent <css-color>` | Changes the accent color, e.g. `accent hotpink` |
| `wallpaper reset` | Clears a custom wallpaper image |
| `lock` | Locks the screen |
| `reboot` | Reloads TetOS (clears the session) |
| `shutdown` | Powers off (refresh to boot again) |
| `panic` | Harmless screen-invert scare |
| `crash` | Harmless fake crash screen |

---

## Notes on how it's built

- Single HTML file — CSS and JS are both inline, so there's nothing else to download or host.
- The file system, open windows, music playlist, and painting canvas all live in plain JavaScript objects in memory — closing the tab or refreshing clears them, by design.
- The VM Sandbox's `<iframe>` uses the `sandbox` attribute to genuinely isolate whatever code you run in it from the rest of the OS.
