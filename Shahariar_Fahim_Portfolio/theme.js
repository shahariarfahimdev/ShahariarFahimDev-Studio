(() => {
  const key = 'fahim-portfolio-theme';
  const paletteKey = 'fahim-portfolio-palette';
  const palettes = ['prism', 'sunset', 'ocean', 'orchid', 'citrus', 'aurora', 'night-neon', 'night-forest', 'night-ember'];
  let currentPalette = 'prism';
  const themes = ['dark', 'light', 'colorful'];
  let currentTheme = 'dark';

  try {
    const saved = localStorage.getItem(key);
    if (themes.includes(saved)) currentTheme = saved;
    const savedPalette = localStorage.getItem(paletteKey);
    if (palettes.includes(savedPalette)) currentPalette = savedPalette;
  } catch {
    // Appearance still works in the current page when storage is unavailable.
  }
  document.documentElement.dataset.theme = currentTheme;
  document.documentElement.dataset.palette = currentPalette;

  document.addEventListener('DOMContentLoaded', () => {
    const picker = document.querySelector('#theme-picker');
    if (!picker) return;

    picker.querySelector(`input[value="${currentTheme}"]`).checked = true;
    const palettePicker = picker.querySelector('.palette-picker');
    const paletteSelect = picker.querySelector('#vibrant-palette');
    palettePicker.hidden = currentTheme !== 'colorful';
    const swatches = [...picker.querySelectorAll('input[name="palette"]')];
    for (const swatch of swatches) swatch.checked = swatch.value === currentPalette;
    if (paletteSelect) paletteSelect.value = currentPalette;
    palettePicker.addEventListener('change', (event) => {
      const value = event.target.value;
      if (!palettes.includes(value)) return;
      currentPalette = value;
      document.documentElement.dataset.palette = value;
      try { localStorage.setItem(paletteKey, value); } catch {
        // Appearance still applies when storage is unavailable.
      }
    });
    picker.addEventListener('change', (event) => {
      const theme = event.target.value;
      if (event.target.name !== 'appearance' || !themes.includes(theme)) return;
      document.documentElement.dataset.theme = theme;
      palettePicker.hidden = theme !== 'colorful';
      try {
        localStorage.setItem(key, theme);
      } catch {
        // The selected appearance is already applied.
      }
    });
    picker.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !picker.open) return;
      picker.open = false;
      picker.querySelector('summary').focus();
    });
    document.addEventListener('click', (event) => {
      if (!picker.contains(event.target)) picker.open = false;
    });
  });
})();
