'use strict';

const demoWindow = document.getElementById('demo-window');
const leftSlot = document.querySelector('.demo-header-slot');
const rightSlot = document.querySelector('.demo-right-slot');
const trafficLights = document.querySelector('.traffic-lights');

const positionSelect = document.getElementById('ctrl-position');
const alwaysIconsCheckbox = document.getElementById('ctrl-always-icons');
const unfocusedCheckbox = document.getElementById('ctrl-unfocused');
const darkCheckbox = document.getElementById('ctrl-dark');

function syncPreview() {
    const pos = positionSelect.value;
    demoWindow.dataset.position = pos;
    demoWindow.dataset.always = String(alwaysIconsCheckbox.checked);
    demoWindow.dataset.unfocused = String(unfocusedCheckbox.checked);
    demoWindow.dataset.theme = darkCheckbox.checked ? 'dark' : 'light';

    const targetSlot = pos === 'right' ? rightSlot : leftSlot;
    if (trafficLights.parentElement !== targetSlot)
        targetSlot.appendChild(trafficLights);
}

positionSelect.addEventListener('change', syncPreview);
alwaysIconsCheckbox.addEventListener('change', syncPreview);
unfocusedCheckbox.addEventListener('change', syncPreview);
darkCheckbox.addEventListener('change', syncPreview);

for (const btn of document.querySelectorAll('.copy-btn')) {
    btn.addEventListener('click', async () => {
        const target = document.getElementById(btn.dataset.copy);
        if (!target)
            return;
        try {
            await navigator.clipboard.writeText(target.textContent.trim());
            const prev = btn.textContent;
            btn.textContent = 'Copied';
            setTimeout(() => { btn.textContent = prev; }, 1400);
        } catch {
            btn.textContent = 'Select & Ctrl+C';
        }
    });
}

syncPreview();
