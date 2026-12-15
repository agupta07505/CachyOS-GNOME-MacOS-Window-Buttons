'use strict';

document.addEventListener('DOMContentLoaded', () => {
    const demoWindow = document.getElementById('demo-window');
    if (demoWindow) {
        const leftSlot = document.querySelector('.demo-header-slot');
        const rightSlot = document.querySelector('.demo-right-slot');
        const trafficLights = document.querySelector('.traffic-lights');
        const positionSelect = document.getElementById('ctrl-position');
        const alwaysIcons = document.getElementById('ctrl-always-icons');
        const unfocused = document.getElementById('ctrl-unfocused');

        const syncPreview = () => {
            const pos = positionSelect.value;
            demoWindow.dataset.position = pos;
            demoWindow.dataset.always = String(alwaysIcons.checked);
            demoWindow.dataset.unfocused = String(unfocused.checked);
            const target = pos === 'right' ? rightSlot : leftSlot;
            if (trafficLights.parentElement !== target)
                target.appendChild(trafficLights);
        };

        positionSelect.addEventListener('change', syncPreview);
        alwaysIcons.addEventListener('change', syncPreview);
        unfocused.addEventListener('change', syncPreview);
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
