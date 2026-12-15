# macOS Traffic Light Window Buttons

A lightweight GNOME Shell extension (GNOME 47–51 / CachyOS GNOME) that replaces window **Close**, **Minimize**, and **Maximize** controls with macOS-style traffic light buttons.

- **Website & Preview:** https://agupta07505.github.io/CachyOS-GNOME-MacOS-Window-Buttons/
- **Download & Docs:** https://agupta07505.github.io/CachyOS-GNOME-MacOS-Window-Buttons/download/
- **Latest Release:** https://github.com/agupta07505/CachyOS-GNOME-MacOS-Window-Buttons/releases/latest
- **License:** [MIT](LICENSE)

## Quick Install

```bash
curl -LO https://github.com/agupta07505/CachyOS-GNOME-MacOS-Window-Buttons/releases/latest/download/gnome-macos-traffic-light-window-buttons-v1.0.0.zip
gnome-extensions install --force gnome-macos-traffic-light-window-buttons-v1.0.0.zip
```

On Wayland, log out and log back in once, then enable:

```bash
gnome-extensions enable macos-window-buttons@cachyos-gnome
```

*(Optional)* Allow Flatpak apps to use the button styles:

```bash
flatpak override --user --filesystem=xdg-config/gtk-3.0:ro --filesystem=xdg-config/gtk-4.0:ro --filesystem=xdg-data/icons:ro --env='QT_QPA_PLATFORM=xcb;wayland'
```

For supported apps, settings, source build, and troubleshooting, see the [website](https://agupta07505.github.io/CachyOS-GNOME-MacOS-Window-Buttons/).

## Author & License

Created by **Animesh Gupta** ([@agupta07505](https://github.com/agupta07505)). Contributions are welcome via pull requests. Licensed under the [MIT License](LICENSE).
