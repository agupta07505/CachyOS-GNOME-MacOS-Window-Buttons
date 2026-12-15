# macOS Window Buttons (`macos-window-buttons@cachyos-gnome`)

A lightweight GNOME Shell extension (GNOME 47–51 / CachyOS GNOME) that turns window close, minimize, and maximize controls into macOS-style traffic light buttons (`14px` circles with `#ff5c5f`, `#fac800`, and `#34c759` fills, crisp `1px` borders, hover-revealed `×` / `−` / diagonal-triangle glyphs, and dimmed unfocused `:backdrop` state).

**Website & Interactive Preview:** https://agupta07505.github.io/CachyOS-GNOME-MacOS-Window-Buttons/

## Features

- **Configurable Left / Right placement**: Switch between macOS left (`close,minimize,maximize:`) and right (`:minimize,maximize,close`) instantly.
- **Native macOS hover & focus states**: Solid dots at rest, all three symbols revealed on group hover, active press darkening, and subtle translucent gray dots on unfocused windows.
- **Always-show icons toggle**: Optionally keep `×`, `−`, and maximize glyphs visible at all times.
- **Non-destructive config management**: Uses `/* BEGIN macos-window-buttons */ ... /* END macos-window-buttons */` blocks in `gtk.css`, `userChrome.css`, and `user.js`, preserving any custom rules and cleanly restoring your original `button-layout` when disabled.

## App Compatibility Matrix

| App / Toolkit | Status | How It Works / Notes |
| --- | --- | --- |
| **GTK4 / Libadwaita** (Files, Settings, Console, Extension Manager, Gaze GUI) | Automatic | Styled via `~/.config/gtk-4.0/gtk.css` |
| **GTK3 & `libdecor-gtk`** (CachyOS Hello, Alacritty, GIMP) | Automatic | Styled via `~/.config/gtk-3.0/gtk.css` |
| **X11 / XWayland native frames** (`mutter-x11-frames`) | Automatic | Rendered by Mutter using GTK4 CSS (`~/.config/gtk-4.0/gtk.css`) |
| **Google Chrome** | Automatic | Reads GTK headerbar/titlebutton styling (Flatpak needs the override below) |
| **Firefox** | Automatic | Styled via managed `chrome/userChrome.css` and `user.js` in detected profiles |
| **Qt5 / Qt6 apps** (CachyOS Kernel Manager, SCX Manager, Btrfs Assistant) | Automatic (after login/reopen) | Uses `QT_QPA_PLATFORM=xcb;wayland` so Mutter draws XWayland frames |
| **Flatpak apps** | One-time override | Grant sandbox access to GTK CSS, icons, and Qt XCB (see below) |
| **Telegram Desktop** | App setting required | Turn on **Settings → Advanced → Use system window frame** (with `QT_QPA_PLATFORM=xcb;wayland`) |
| **VS Code / standard Electron** | App setting required | Set `"window.titleBarStyle": "native"` in settings |
| **Custom frameless apps** (e.g. Antigravity `--agy-custom-window-controls=1`) | Not supported | Hardcodes `titleBarStyle: 'hidden'` and renders HTML/DOM controls inside its own canvas |

> **Why custom-drawn Wayland apps cannot be forced by an extension:** On GNOME Wayland, Mutter does not draw server-side titlebars for Wayland clients. Apps that hide the system frame and paint their own controls inside their client buffer (HTML/DOM or custom Qt widgets) do not consult GNOME Shell or GTK CSS.

## Installation

### Option A: Install from GitHub Release (Fastest)

```bash
curl -LO https://github.com/agupta07505/CachyOS-GNOME-MacOS-Window-Buttons/releases/latest/download/macos-window-buttons@cachyos-gnome.shell-extension.zip
gnome-extensions install --force macos-window-buttons@cachyos-gnome.shell-extension.zip
```

### Option B: Build from Source

```bash
git clone https://github.com/agupta07505/CachyOS-GNOME-MacOS-Window-Buttons.git
cd CachyOS-GNOME-MacOS-Window-Buttons
glib-compile-schemas schemas/
gnome-extensions pack --force --extra-source=lib --schema=schemas/org.gnome.shell.extensions.macos-window-buttons.gschema.xml
gnome-extensions install --force macos-window-buttons@cachyos-gnome.shell-extension.zip
```

**On Wayland, log out and log back in once** (a full Log Out, not Lock Screen) so `gnome-shell` scans the newly installed extension folder, then enable it:

```bash
gnome-extensions enable macos-window-buttons@cachyos-gnome
```

### Enable Support for All Flatpak Apps (Recommended)

Flatpak sandboxes block `~/.config/gtk-3.0` and `~/.config/gtk-4.0` by default. Allow read-only access once for all current and future Flatpak apps:

```bash
flatpak override --user \
  --filesystem=xdg-config/gtk-3.0:ro \
  --filesystem=xdg-config/gtk-4.0:ro \
  --filesystem=xdg-data/icons:ro \
  --env='QT_QPA_PLATFORM=xcb;wayland'
```

To revert all Flatpak overrides later:

```bash
flatpak override --user --reset
```

## Settings

Open **Extension Manager** (or **Extensions**) → **macOS Window Buttons** → **Settings**, or run:

```bash
gnome-extensions prefs macos-window-buttons@cachyos-gnome
```

| Setting | Default | Description |
| --- | --- | --- |
| **Button position** | `Left (macOS)` | Switch between Left (`close,minimize,maximize:`) and Right (`:minimize,maximize,close`) |
| **Always show button icons** | `false` | Show `×`, `−`, and maximize icons at rest instead of only on hover |
| **Dim unfocused windows** | `true` | Turn background window buttons subtle gray until hovered |
| **Style Firefox titlebar** | `true` | Manage `chrome/userChrome.css` and `user.js` in Firefox profiles |
| **Use Mutter frames for Qt apps** | `true` | Set `QT_QPA_PLATFORM=xcb;wayland` in `~/.config/environment.d/` and `systemd --user` |

## Enable / Disable / Uninstall

```bash
# Enable / Disable
gnome-extensions enable macos-window-buttons@cachyos-gnome
gnome-extensions disable macos-window-buttons@cachyos-gnome

# Uninstall completely
gnome-extensions uninstall macos-window-buttons@cachyos-gnome
```

## Troubleshooting

- **Extension does not appear after install**: On Wayland, a full **Log Out** and **Log In** (not just locking the screen) is required for `gnome-shell` to discover newly added extension folders or reload updated extension JS.
- **Open apps still show old buttons**: Changing **Button position** applies immediately to open windows, whereas CSS/Firefox/`QT_QPA_PLATFORM` changes apply when you close and reopen those apps.
- **Telegram Desktop still shows `— □ ×`**: Open Telegram **Settings → Advanced** and enable **Use system window frame**, then restart Telegram (and ensure you have logged out/in once after installing/updating so `gnome-shell` exports `QT_QPA_PLATFORM=xcb;wayland` to app launches).
- **Check extension status & logs**:
  ```bash
  gnome-extensions info macos-window-buttons@cachyos-gnome
  journalctl --user -b /usr/bin/gnome-shell | tail -n 50
  ```
