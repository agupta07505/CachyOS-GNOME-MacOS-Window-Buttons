# macOS Traffic Light Window Buttons

A clean, lightweight GNOME Shell extension (GNOME 47–51 / CachyOS GNOME) that turns window **Close**, **Minimize**, and **Maximize** controls into macOS-style traffic light buttons (`14px` circles with `#ff5c5f`, `#fac800`, and `#34c759` fills, crisp `1px` borders, hover-revealed symbols, and dimmed unfocused `:backdrop` state).

- **Website:** https://agupta07505.github.io/CachyOS-GNOME-MacOS-Window-Buttons/
- **Download Page:** https://agupta07505.github.io/CachyOS-GNOME-MacOS-Window-Buttons/download/
- **Latest Release:** https://github.com/agupta07505/CachyOS-GNOME-MacOS-Window-Buttons/releases/latest
- **License:** [MIT](LICENSE) — free for anyone to use, modify, and redistribute.

## Features

- **Left or Right placement**: Switch instantly between macOS left (`close,minimize,maximize:`) and right (`:minimize,maximize,close`).
- **Native macOS hover & focus states**: Solid dots at rest, all three icons (`×`, `−`, diagonal maximize triangles) revealed together on hover, active press darkening, and subtle translucent gray dots on unfocused windows.
- **Always-show icons toggle**: Optionally keep symbols visible at all times.
- **Non-destructive config management**: Uses `/* BEGIN macos-window-buttons */ ... /* END macos-window-buttons */` blocks in `gtk.css`, `userChrome.css`, and `user.js`, preserving custom rules and restoring your original `button-layout` when disabled.

## Installation

### Option A: Install Release Package (Fastest)

```bash
curl -LO https://github.com/agupta07505/CachyOS-GNOME-MacOS-Window-Buttons/releases/latest/download/gnome-macos-traffic-light-window-buttons-v1.0.0.zip
gnome-extensions install --force gnome-macos-traffic-light-window-buttons-v1.0.0.zip
```

### Option B: Build from Source

```bash
git clone https://github.com/agupta07505/CachyOS-GNOME-MacOS-Window-Buttons.git
cd CachyOS-GNOME-MacOS-Window-Buttons
glib-compile-schemas schemas/
gnome-extensions pack --force --extra-source=lib \
  --schema=schemas/org.gnome.shell.extensions.macos-window-buttons.gschema.xml
gnome-extensions install --force macos-window-buttons@cachyos-gnome.shell-extension.zip
```

**On Wayland, log out and log back in once** (full Log Out, not Lock Screen) so `gnome-shell` discovers the extension directory, then enable it:

```bash
gnome-extensions enable macos-window-buttons@cachyos-gnome
```

### Enable Support for All Flatpak Apps (Recommended)

Flatpak sandboxes isolate `~/.config/gtk-3.0` and `~/.config/gtk-4.0` by default. Grant read-only access once for all installed and future Flatpaks:

```bash
flatpak override --user \
  --filesystem=xdg-config/gtk-3.0:ro \
  --filesystem=xdg-config/gtk-4.0:ro \
  --filesystem=xdg-data/icons:ro \
  --env='QT_QPA_PLATFORM=xcb;wayland'
```

Revert Flatpak overrides anytime with `flatpak override --user --reset`.

## App Compatibility Matrix

| App / Toolkit | Status | How It Works / Notes |
| --- | --- | --- |
| **GTK4 / Libadwaita** (Files, Settings, Console, Extension Manager, Gaze GUI) | Automatic | Styled via `~/.config/gtk-4.0/gtk.css` |
| **GTK3 & `libdecor-gtk`** (CachyOS Hello, Alacritty, GIMP) | Automatic | Styled via `~/.config/gtk-3.0/gtk.css` |
| **X11 / XWayland native frames** (`mutter-x11-frames`) | Automatic | Rendered by Mutter using GTK4 CSS |
| **Google Chrome** | Automatic | Reads GTK headerbar/titlebutton styling (Flatpak needs the override above) |
| **Firefox** | Automatic | Styled via managed `chrome/userChrome.css` and `user.js` in detected profiles |
| **Qt5 / Qt6 apps** (CachyOS Kernel Manager, SCX Manager, Btrfs Assistant) | Automatic (after login/reopen) | Uses `QT_QPA_PLATFORM=xcb;wayland` so Mutter draws XWayland frames |
| **Flatpak apps** | One-time override | Grant sandbox access to GTK CSS, icons, and Qt XCB (see above) |
| **Telegram Desktop** | App setting required | Turn on **Settings → Advanced → Use system window frame** (with `QT_QPA_PLATFORM=xcb;wayland`) |
| **VS Code / standard Electron** | App setting required | Set `"window.titleBarStyle": "native"` in settings |
| **Custom frameless apps** (e.g. Antigravity `--agy-custom-window-controls=1`) | Not supported | Hardcodes `titleBarStyle: 'hidden'` and draws custom HTML/DOM buttons |

> **Why custom-drawn Wayland apps cannot be forced by an extension:** On GNOME Wayland, Mutter does not draw server-side titlebars for Wayland clients. Apps that hide the system frame and paint their own controls inside their client buffer do not consult GNOME Shell or GTK CSS.

## Settings & CLI Management

Open **Extension Manager** (or **Extensions**) → **macOS Traffic Light Window Buttons** → **Settings**, or run:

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

```bash
# Enable / Disable / Uninstall
gnome-extensions enable macos-window-buttons@cachyos-gnome
gnome-extensions disable macos-window-buttons@cachyos-gnome
gnome-extensions uninstall macos-window-buttons@cachyos-gnome
```

## Contributing

Created and maintained by **Animesh Gupta** ([@agupta07505](https://github.com/agupta07505)).

Contributions, bug reports, and pull requests are welcome:
1. Fork the repository and create a feature branch.
2. Keep changes minimal, well-scoped, and verify schemas (`glib-compile-schemas --strict schemas/`) and GTK3/GTK4 CSS parsing.
3. Open a pull request describing what was tested and which GNOME/CachyOS versions were verified.

## License

Licensed under the [MIT License](LICENSE). Anyone is free to use, copy, modify, merge, publish, and distribute this extension.
