'use strict';

import Gio from 'gi://Gio';
import GLib from 'gi://GLib';

import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';

import {
    installFirefoxThemes,
    installGtkThemes,
    installQtEnvFile,
    removeFirefoxThemes,
    removeGtkThemes,
    removeQtEnvFile,
} from './lib/stylesheets.js';

const WM_PREFS_SCHEMA = 'org.gnome.desktop.wm.preferences';
const BUTTON_LAYOUT_KEY = 'button-layout';
const LAYOUTS = {
    left: 'close,minimize,maximize:',
    right: ':minimize,maximize,close',
};

function runSystemctlUser(args) {
    try {
        const proc = Gio.Subprocess.new(['systemctl', '--user', ...args], Gio.SubprocessFlags.NONE);
        proc.wait_async(null, null);
    } catch (e) {
        console.error('[macos-window-buttons] systemctl --user failed:', e);
    }
}

export default class MacOsWindowButtonsExtension extends Extension {
    enable() {
        this._settings = this.getSettings();
        this._wmSettings = new Gio.Settings({ schema_id: WM_PREFS_SCHEMA });

        const targetLayout = this._targetButtonLayout();
        if (!this._settings.get_boolean('saved-layout-active')) {
            const currentLayout = this._wmSettings.get_string(BUTTON_LAYOUT_KEY);
            if (currentLayout !== targetLayout) {
                this._settings.set_string('previous-button-layout', currentLayout);
                this._settings.set_boolean('saved-layout-active', true);
            }
        }

        this._syncButtonLayout();
        this._syncThemes();
        this._syncQtEnv();

        this._signalIds = [
            this._settings.connect('changed::button-position', () => this._syncButtonLayout()),
            this._settings.connect('changed::always-show-icons', () => this._syncThemes()),
            this._settings.connect('changed::dim-unfocused', () => this._syncThemes()),
            this._settings.connect('changed::firefox-theme', () => this._syncThemes()),
            this._settings.connect('changed::qt-xcb-frames', () => this._syncQtEnv()),
        ];
    }

    disable() {
        if (this._settings && this._signalIds) {
            for (const id of this._signalIds)
                this._settings.disconnect(id);
        }
        this._signalIds = null;

        if (!Main.sessionMode.isLocked) {
            try {
                removeGtkThemes();
                removeFirefoxThemes();
            } catch (e) {
                console.error(`[${this.uuid}] Failed to remove themes:`, e);
            }

            this._teardownQtEnv();

            if (this._settings?.get_boolean('saved-layout-active') && this._wmSettings) {
                const previousLayout = this._settings.get_string('previous-button-layout');
                this._wmSettings.set_string(BUTTON_LAYOUT_KEY, previousLayout);
                this._settings.set_boolean('saved-layout-active', false);
            }
        }

        this._wmSettings = null;
        this._settings = null;
    }

    _targetButtonLayout() {
        return LAYOUTS[this._settings.get_string('button-position')] ?? LAYOUTS.left;
    }

    _syncButtonLayout() {
        if (!this._settings || !this._wmSettings)
            return;

        const targetLayout = this._targetButtonLayout();
        if (this._wmSettings.get_string(BUTTON_LAYOUT_KEY) !== targetLayout)
            this._wmSettings.set_string(BUTTON_LAYOUT_KEY, targetLayout);
    }

    _syncThemes() {
        if (!this._settings)
            return;

        const options = {
            alwaysShowIcons: this._settings.get_boolean('always-show-icons'),
            dimUnfocused: this._settings.get_boolean('dim-unfocused'),
        };

        try {
            installGtkThemes(options);
            if (this._settings.get_boolean('firefox-theme'))
                installFirefoxThemes(options);
            else
                removeFirefoxThemes();
        } catch (e) {
            console.error(`[${this.uuid}] Failed to write themes:`, e);
        }
    }

    _syncQtEnv() {
        if (!this._settings)
            return;

        if (this._settings.get_boolean('qt-xcb-frames')) {
            const current = GLib.getenv('QT_QPA_PLATFORM');
            if (!this._settings.get_boolean('qt-env-managed')) {
                if (current && current !== 'xcb' && current !== 'xcb;wayland')
                    return;
                this._settings.set_boolean('qt-env-managed', true);
            }
            try {
                installQtEnvFile();
            } catch (e) {
                console.error(`[${this.uuid}] Failed to write environment.d config:`, e);
            }
            GLib.setenv('QT_QPA_PLATFORM', 'xcb;wayland', true);
            runSystemctlUser(['set-environment', 'QT_QPA_PLATFORM=xcb;wayland']);
        } else {
            this._teardownQtEnv();
        }
    }

    _teardownQtEnv() {
        if (!this._settings?.get_boolean('qt-env-managed'))
            return;

        try {
            removeQtEnvFile();
        } catch (e) {
            console.error(`[${this.uuid}] Failed to remove environment.d config:`, e);
        }
        GLib.unsetenv('QT_QPA_PLATFORM');
        runSystemctlUser(['unset-environment', 'QT_QPA_PLATFORM']);
        this._settings.set_boolean('qt-env-managed', false);
    }
}
