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

    const iconOnly = !!picker.querySelector('.icon-only');
    const palettePicker = picker.querySelector('.palette-picker');
    const paletteSelect = picker.querySelector('#vibrant-palette');
    function sync() {
      const selected = iconOnly && currentTheme === 'colorful' ? currentPalette : currentTheme;
      const radio = picker.querySelector('input[name="appearance"][value="' + selected + '"]');
      if (radio) radio.checked = true;
      if (palettePicker) palettePicker.hidden = currentTheme !== 'colorful';
      if (paletteSelect) paletteSelect.value = currentPalette;
      for (const swatch of picker.querySelectorAll('input[name="palette"]')) swatch.checked = swatch.value === currentPalette;
    }
    sync();
    picker.addEventListener('change', (event) => {
      const value = event.target.value;
      if (palettes.includes(value) && ['appearance', 'palette'].includes(event.target.name)) {
        currentPalette = value;
        currentTheme = 'colorful';
      } else if (event.target.name === 'appearance' && themes.includes(value)) {
        currentTheme = value;
      } else return;
      document.documentElement.dataset.theme = currentTheme;
      document.documentElement.dataset.palette = currentPalette;
      try {
        localStorage.setItem(key, currentTheme);
        localStorage.setItem(paletteKey, currentPalette);
      } catch {
        // Appearance still applies when storage is unavailable.
      }
      sync();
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
