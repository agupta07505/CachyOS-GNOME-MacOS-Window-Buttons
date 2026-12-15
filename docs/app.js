'use strict';

(() => {
    const saved = localStorage.getItem('mwb-theme');
    const theme = saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.dataset.theme = theme === 'light' ? 'light' : 'dark';
})();

document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        const updateThemeLabel = () => {
            const isDark = document.documentElement.dataset.theme === 'dark';
            themeBtn.textContent = isDark ? 'Light' : 'Dark';
        };
        updateThemeLabel();
        themeBtn.addEventListener('click', () => {
            const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
            document.documentElement.dataset.theme = next;
            localStorage.setItem('mwb-theme', next);
            updateThemeLabel();
        });
    }

    const menuBtn = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    if (menuBtn && sidebar) {
        menuBtn.addEventListener('click', () => sidebar.classList.toggle('open'));
        sidebar.addEventListener('click', (e) => {
            if (e.target.tagName === 'A')
                sidebar.classList.remove('open');
        });
    }

    const demoWindow = document.getElementById('demo-window');
    if (demoWindow) {
        const leftSlot = document.querySelector('.demo-header-slot');
        const rightSlot = document.querySelector('.demo-right-slot');
        const trafficLights = document.querySelector('.traffic-lights');
        const positionSelect = document.getElementById('ctrl-position');
        const alwaysIcons = document.getElementById('ctrl-always-icons');
        const unfocused = document.getElementById('ctrl-unfocused');
        const dark = document.getElementById('ctrl-dark');

        const syncPreview = () => {
            const pos = positionSelect.value;
            demoWindow.dataset.position = pos;
            demoWindow.dataset.always = String(alwaysIcons.checked);
            demoWindow.dataset.unfocused = String(unfocused.checked);
            demoWindow.dataset.theme = dark.checked ? 'dark' : 'light';
            const target = pos === 'right' ? rightSlot : leftSlot;
            if (trafficLights.parentElement !== target)
                target.appendChild(trafficLights);
        };

        positionSelect.addEventListener('change', syncPreview);
        alwaysIcons.addEventListener('change', syncPreview);
        unfocused.addEventListener('change', syncPreview);
        dark.addEventListener('change', syncPreview);
        syncPreview();
    }

    for (const btn of document.querySelectorAll('.copy-btn')) {
        btn.addEventListener('click', async () => {
            const code = document.getElementById(btn.dataset.copy);
            if (!code)
                return;
            try {
                await navigator.clipboard.writeText(code.textContent.trim());
                const prev = btn.textContent;
                btn.textContent = 'Copied';
                setTimeout(() => { btn.textContent = prev; }, 1400);
            } catch {
                btn.textContent = 'Ctrl+C';
            }
        });
    }
});
