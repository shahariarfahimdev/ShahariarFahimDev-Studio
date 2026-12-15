(() => {
 const button = document.getElementById('vercel-toggle');
 const panel = document.getElementById('vercel-apps');
 if (!button || !panel) return;
 const list = panel.querySelector('div');
 let loaded = false;
 button.addEventListener('click', async () => {
   const open = button.getAttribute('aria-expanded') !== 'true';
   button.setAttribute('aria-expanded', String(open));
   panel.hidden = !open;
   panel.style.display = open ? '' : 'none';
   button.style.boxShadow = open ? '0 0 0 2px currentColor' : '';
   if (!open || loaded) return;
   try {
     const response = await fetch('vercel-projects.json', {cache:'no-cache'});
     if (!response.ok) return;
     const projects = await response.json();
     if (!Array.isArray(projects)) return;
     const existing = new Set(Array.from(list.querySelectorAll('a'), a => a.href));
     for (const project of projects) {
       const url = new URL(project.url);
       if (url.protocol !== 'https:' || existing.has(url.href)) continue;
       const a = document.createElement('a');
       a.className = 'button button-outline';
       a.href = url.href;
       a.target = '_blank';
       a.rel = 'noopener noreferrer';
       a.textContent = '▲ ' + project.name;
       list.append(a);
       existing.add(url.href);
     }
     loaded = true;
   } catch (_) { /* Existing public links remain available. */ }
 });
})();