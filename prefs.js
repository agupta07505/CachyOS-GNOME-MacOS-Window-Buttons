'use strict';

import Adw from 'gi://Adw';
import Gio from 'gi://Gio';
import Gtk from 'gi://Gtk';

import { ExtensionPreferences } from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

const POSITIONS = ['left', 'right'];
const LAYOUTS = {
    left: 'close,minimize,maximize:',
    right: ':minimize,maximize,close',
};

export default class MacOsWindowButtonsPreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();
        const wmSettings = new Gio.Settings({ schema_id: 'org.gnome.desktop.wm.preferences' });

        const page = new Adw.PreferencesPage({
            title: 'macOS Window Buttons',
            icon_name: 'preferences-desktop-theme-symbolic',
        });

        const appearanceGroup = new Adw.PreferencesGroup({
            title: 'Traffic Light Behavior',
        });

        const positionRow = new Adw.ComboRow({
            title: 'Button position',
            subtitle: 'Place window buttons on the left (macOS) or right side',
            model: Gtk.StringList.new(['Left (macOS)', 'Right']),
            selected: settings.get_string('button-position') === 'right' ? 1 : 0,
        });

        const selectedSignalId = positionRow.connect('notify::selected', () => {
            const pos = POSITIONS[positionRow.selected] ?? 'left';
            if (settings.get_string('button-position') !== pos)
                settings.set_string('button-position', pos);
            const layout = LAYOUTS[pos];
            if (wmSettings.get_string('button-layout') !== layout)
                wmSettings.set_string('button-layout', layout);
        });

        const posSettingId = settings.connect('changed::button-position', () => {
            const idx = settings.get_string('button-position') === 'right' ? 1 : 0;
            if (positionRow.selected !== idx)
                positionRow.selected = idx;
        });

        window.connect('close-request', () => {
            positionRow.disconnect(selectedSignalId);
            settings.disconnect(posSettingId);
        });

        appearanceGroup.add(positionRow);

        const alwaysShowRow = new Adw.SwitchRow({
            title: 'Always show button icons',
            subtitle: 'Show ×, −, and maximize symbols at rest instead of only on hover',
        });
        settings.bind('always-show-icons', alwaysShowRow, 'active', Gio.SettingsBindFlags.DEFAULT);
        appearanceGroup.add(alwaysShowRow);

        const dimUnfocusedRow = new Adw.SwitchRow({
            title: 'Dim unfocused windows',
            subtitle: 'Make background window buttons subtle gray until hovered',
        });
        settings.bind('dim-unfocused', dimUnfocusedRow, 'active', Gio.SettingsBindFlags.DEFAULT);
        appearanceGroup.add(dimUnfocusedRow);

        const appsGroup = new Adw.PreferencesGroup({
            title: 'Extra App Compatibility',
        });

        const firefoxRow = new Adw.SwitchRow({
            title: 'Style Firefox titlebar',
            subtitle: 'Apply macOS traffic lights to Firefox profiles via userChrome.css',
        });
        settings.bind('firefox-theme', firefoxRow, 'active', Gio.SettingsBindFlags.DEFAULT);
        appsGroup.add(firefoxRow);

        const qtXcbRow = new Adw.SwitchRow({
            title: 'Use Mutter frames for Qt apps',
            subtitle: 'Set QT_QPA_PLATFORM=xcb;wayland so Qt5/Qt6 apps use GTK4/Mutter macOS buttons',
        });
        settings.bind('qt-xcb-frames', qtXcbRow, 'active', Gio.SettingsBindFlags.DEFAULT);
        appsGroup.add(qtXcbRow);

        const infoGroup = new Adw.PreferencesGroup({
            title: 'Notes',
        });
        infoGroup.add(new Adw.ActionRow({
            title: 'Already-open applications',
            subtitle: 'Button position updates immediately. Reopen running apps to reload CSS or Qt platform changes.',
        }));

        page.add(appearanceGroup);
        page.add(appsGroup);
        page.add(infoGroup);
        window.add(page);
    }
}
