# macOS Window Buttons (`macos-window-buttons@cachyos-gnome`)

GNOME Shell extension (GNOME 47–51 / CachyOS GNOME) that converts window close, minimize, and maximize buttons into macOS traffic lights, configurable for Left (`close,minimize,maximize:`) or Right (`:minimize,maximize,close`) placement.

## App Coverage

- **GTK4 / Libadwaita** (Files, Settings, Console, Gaze GUI, etc.) via `~/.config/gtk-4.0/gtk.css`
- **XWayland / X11 frames** (`mutter-x11-frames`, which links GTK4)
- **GTK3 & `libdecor-gtk` Wayland apps** (CachyOS Hello, Alacritty, GIMP, etc.) via `~/.config/gtk-3.0/gtk.css`
- **Firefox** via managed `chrome/userChrome.css` and `user.js` in detected profiles (`~/.config/mozilla/firefox` / `~/.mozilla/firefox`)
- **Qt5 / Qt6 apps** (CachyOS Kernel Manager, SCX Manager, Btrfs Assistant, etc.) via `QT_QPA_PLATFORM=xcb` so Mutter draws their frames
- **Flatpak GTK apps**: Grant access once with:
  ```bash
  flatpak override --user --filesystem=xdg-config/gtk-3.0:ro --filesystem=xdg-config/gtk-4.0:ro --filesystem=xdg-data/icons:ro
  ```

> Note: Apps that draw custom non-GTK titlebars inside their own Chromium/Electron canvas (such as Chrome without "Use system title bar and borders", or Antigravity with `--agy-custom-window-controls=1`) cannot be overridden at the GNOME compositor level on Wayland.

## Install / Enable

```bash
glib-compile-schemas schemas/
gnome-extensions pack --force --extra-source=lib --schema=schemas/org.gnome.shell.extensions.macos-window-buttons.gschema.xml
gnome-extensions install --force macos-window-buttons@cachyos-gnome.shell-extension.zip
gnome-extensions enable macos-window-buttons@cachyos-gnome
```
