const projects = {
  elevator: {
    title: 'Smart Elevator',
    category: 'Campus prototype',
    description: 'Ajay Singh and I developed a project site exploring elevator congestion at City Tech. The proposal lets riders enter their floor in the lobby and groups them by destination before they board.',
    preview: elevatorPreview,
  },
  numbers: {
    title: 'Crazy Numbers',
    category: 'Web app',
    description: 'This JavaScript project creates a grid of randomly selected letters and numbers, assigns styles to each tile, and shows the total generated.',
    preview: numbersPreview,
  },
  os: {
    title: 'FahimOS',
    category: 'Web app',
    description: 'A browser-based planner with a daily schedule, assignments, study resources, and tasks. FahimOS saves data locally and supports JSON import and export.',
    preview: plannerPreview,
  },
  game: {
    title: 'The Last Five Minutes',
    category: 'Game development',
    description: 'A cinematic RPG Maker MV adventure with randomized puzzle clues, combat, checkpoints, and a five-minute finale.',
    preview: null,
  },
  calendar: {
    title: 'React Calendar 2026',
    category: 'Web app',
    description: 'Built for CST 3519 at City Tech. A reusable React month component displays dates generated with JavaScript, and a CSS Grid lays out the full year.',
    preview: calendarPreview,
  },
};

const projectDialog = document.querySelector('#project-dialog');
const demo = document.querySelector('#dialog-demo');
const closeButton = document.querySelector('#dialog-close');
const dialogLinks = document.querySelector('#dialog-links');
let projectOpener;

function makeLink(label, href, className) {
  const link = document.createElement('a');
  link.textContent = label;
  link.href = href;
  link.className = className;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}

let projectMedia = {};

function cardMedia(card) {
  return projectMedia[card.dataset.mediaKey] ?? projectMedia.repository;
}

function buildCover(media) {
  const img = document.createElement('img');
  img.src = media.image;
  img.alt = media.alt;
  img.width = 640;
  img.height = 320;
  img.loading = 'lazy';
  return img;
}

function setCardCover(card) {
  const media = cardMedia(card);
  if (!media || media === projectMedia.repository && card.querySelector('.project-art')) return;
  const cover = document.createElement('div');
  cover.className = 'project-art project-cover';
  cover.append(buildCover(media));
  const previous = card.querySelector('.project-art');
  if (previous) previous.replaceWith(cover);
  else card.prepend(cover);

  const actions = card.querySelector('.card-actions');
  if (media.label === 'Play game' && !actions.querySelector('a[href^="https://shahariarfahimdev.github.io/"]')) {
    actions.append(makeLink('Play game', media.live, 'text-link'));
  }
}

function addExploreButton(card) {
  const actions = card.querySelector('.card-actions');
  if (actions.querySelector('[data-project]')) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'button button-card';
  button.dataset.project = '';
  button.textContent = 'Explore project';
  button.setAttribute('aria-label', 'Explore ' + card.querySelector('h3').textContent);
  actions.prepend(button);
}

document.querySelector('#project-grid').addEventListener('click', (event) => {
  const button = event.target.closest('[data-project]');
  if (!button) return;

  const card = button.closest('.project-card');
  const project = projects[button.dataset.project];
  const title = project?.title ?? card.querySelector('h3').textContent;
  const description = project?.description ?? card.querySelector('.project-body > p:not(.card-category)')?.textContent ?? '';
  const source = card.querySelector('a[href^="https://github.com/"]');
  const media = cardMedia(card);
  const direct = card.querySelector('a[href^="https://shahariarfahimdev.github.io/"]');
  const dialogCover = document.querySelector('#dialog-cover');

  projectOpener = button;
  document.querySelector('#dialog-title').textContent = title;
  document.querySelector('#dialog-category').textContent = project?.category ?? card.querySelector('.card-category').textContent;
  const descriptionElement = document.querySelector('#dialog-description');
  descriptionElement.textContent = description;
  descriptionElement.hidden = !description;
  dialogLinks.replaceChildren();
  if (card.dataset.vercel && card.dataset.vercel !== card.dataset.homepage) dialogLinks.append(makeLink('Open on Vercel', card.dataset.vercel, 'button button-outline'));
  const liveUrl = card.dataset.homepage ?? media?.live ?? direct?.href;
  if (liveUrl) {
    dialogLinks.append(makeLink(card.dataset.homepage?.startsWith('demos/') ? (card.querySelector('a[href="' + card.dataset.homepage + '"]')?.textContent.trim() || 'Open interactive preview') : media?.label ?? direct?.textContent.trim() ?? 'Open project website', liveUrl, 'button button-primary'));
  }
  if (source) dialogLinks.append(makeLink('View source on GitHub', source.href, 'button button-outline'));
  dialogLinks.hidden = !dialogLinks.childElementCount;

  dialogCover.replaceChildren();
  dialogCover.hidden = !media;
  if (media) dialogCover.append(buildCover(media));

  demo.replaceChildren();
  demo.hidden = !project?.preview;
  if (project?.preview) project.preview(demo);
  projectDialog.showModal();
  projectDialog.scrollTop = 0;
  closeButton.focus();
});

closeButton.addEventListener('click', () => projectDialog.close());
projectDialog.addEventListener('close', () => projectOpener?.focus({ preventScroll: true }));
projectDialog.addEventListener('click', (event) => {
  if (event.target === projectDialog) projectDialog.close();
});

const filters = document.querySelector('.filters');
const projectGrid = document.querySelector('#project-grid');
const projectCards = [...projectGrid.querySelectorAll('.project-card')];
const curatedProjects = [...projectCards];
const repositoryCards = new Map();
const projectCategories = {"fahimx-system-monitor":"python","flutter-android-ui-lab":"mobile","interactive-pixel-fish":"mobile","csharp-oop-class-testing":"dotnet","pnt_seleniumbootcamp_2022":"testing","pnt_hrsystems_2022":"testing","pnt_javamidterm_2022":"learning","complete_java":"learning","chronos-fall":"game","the-last-five-minutes":"game","connect-4-web":"game","connect-four-basic":"game","flappy-bird":"game","whats-up-bro-game":"game","smart-elevator":"design","greenmarket-connect":"design","cloud-cert-academy":"learning","g23-exam-master":"learning","fahimx-terminal":"tools","ai_memory-site":"data","java-swing-calculator":"java","javafx-scenebuilder-ui":"java"};
function categoryFor(repo, fallback = 'repository') { return projectCategories[repo.fullName.split('/')[1].toLowerCase()] || repo.category || fallback; }
for (const card of curatedProjects) {
  const link = card.querySelector('a[href^="https://github.com/shahariarfahimdev/"]');
  if (link) {
    const path = new URL(link.href).pathname.slice(1).toLowerCase();
    card.dataset.mediaKey = path.split('/')[1];
    repositoryCards.set(path, card);
    card.dataset.category = projectCategories[path.split('/')[1]] || card.dataset.category;
  }
  addExploreButton(card);
}
let pinnedCards = null;
const filterStatus = document.querySelector('#filter-status');
const projectToggles = [...document.querySelectorAll('[data-project-toggle]')];

const controls = document.createElement('div');
controls.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-left:auto';
const searchInput = document.createElement('input');
searchInput.type = 'search'; searchInput.placeholder = 'Search projects…'; searchInput.setAttribute('aria-label','Search projects'); searchInput.className = 'project-search'; controls.append(searchInput);
const sortSelect = document.createElement('select');
const languageSelect = document.createElement('select');
for (const [select,label,options] of [[sortSelect,'Sort projects',[['default','Default order'],['asc','A–Z'],['desc','Z–A']]],[languageSelect,'Filter by language',[['all','All languages'],['Java','Java'],['JavaScript','JavaScript'],['TypeScript','TypeScript'],['C','C'],['C++','C++'],['C#','C#'],['Python','Python'],['Dart','Dart'],['HTML','HTML'],['CSS','CSS'],['PHP','PHP'],['SQL','SQL']]]]) {
  select.setAttribute('aria-label',label);
  select.className = 'button button-outline';
  select.style.cssText = 'font-size:11px;padding:4px 8px;min-height:28px;width:auto;background:transparent;color:inherit';
  for (const [value,name] of options) select.add(new Option(name,value));
  controls.append(select);
}
searchInput.addEventListener('input', () => {
  const active = filters.querySelector('[aria-pressed="true"]');
  showProjects(searchInput.value.trim() && active.dataset.filter === 'featured' ? filters.querySelector('[data-filter="all"]') : active);
});
const topToggle = projectToggles[0];
topToggle.before(controls);
for (const toggle of projectToggles) toggle.style.cssText = 'font-size:11px;padding:4px 8px;min-height:28px';
function languages(card) {
  return [card.dataset.language || '', ...Array.from(card.querySelectorAll('.tags li,.card-category'), el => el.textContent)].flatMap(s => s.split(/[·,|/]/)).map(s => s.trim().toLowerCase());
}
for (const select of [sortSelect,languageSelect]) select.addEventListener('change', () => {
  showProjects(filters.querySelector('[aria-pressed="true"]'));
});
function showProjects(button) {
  for (const filter of filters.querySelectorAll('[data-filter]')) {
    filter.setAttribute('aria-pressed', String(filter === button));
  }

  const category = button.dataset.filter;
  let visibleCount = 0;
  for (const card of projectCards) {
    const categoryMatches = category === 'featured'
      ? (pinnedCards ? pinnedCards.includes(card) : card.hasAttribute('data-featured'))
      : category === 'all' || category === card.dataset.category;
    const query = searchInput.value.trim().toLowerCase();
    const matches = categoryMatches && (languageSelect.value === 'all' || languages(card).includes(languageSelect.value.toLowerCase())) && (!query || (card.textContent + ' ' + (card.dataset.language || '')).toLowerCase().includes(query));
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  }
  // Preserve the curated engineering-impact order even when the GitHub pin feed has a different order.
  const order = category === 'featured' && pinnedCards ? [...pinnedCards, ...projectCards.filter(card => !pinnedCards.includes(card))] : projectCards;
  const sorted = [...order];
  if (sortSelect.value !== 'default') sorted.sort((a,b) => (sortSelect.value === 'asc' ? 1 : -1) * a.querySelector('h3').textContent.localeCompare(b.querySelector('h3').textContent, undefined, {sensitivity:'base',numeric:true}));
  for (const card of sorted) projectGrid.append(card);
  filterStatus.textContent = category === 'featured' ? `${visibleCount} featured projects · ${projectCards.length} total` : `${visibleCount} of ${projectCards.length} projects shown`;
  for (const toggle of projectToggles) {
    const expanded = category === 'all';
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.textContent = expanded ? 'Collapse to featured ↑' : `Expand all projects (${projectCards.length}) ↓`;
  }
  const allFilter = filters.querySelector('[data-filter="all"]');
  allFilter.textContent = `All projects (${projectCards.length})`;
}

filters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (button) showProjects(button);
});
for (const toggle of projectToggles) {
  toggle.addEventListener('click', () => {
    const collapse = filters.querySelector('[data-filter="all"]').getAttribute('aria-pressed') === 'true';
    showProjects(filters.querySelector(collapse ? '[data-filter="featured"]' : '[data-filter="all"]'));
    if (collapse && toggle.dataset.projectToggle === 'bottom') document.querySelector('#projects-title').scrollIntoView({ block: 'start', behavior: 'instant' });
  });
}
showProjects(filters.querySelector('[aria-pressed="true"]'));

function setProjectHomepage(card, homepage) {
  if (typeof homepage !== 'string' || !(/^(https:\/\/[^\s]+|demos\/[a-z0-9_-]+\.html)$/i.test(homepage))) return;
  card.dataset.homepage = homepage;
}

function addDeploymentLink(card, repo) {
  if (typeof repo.vercel !== 'string' || !/^https:\/\/[a-z0-9.-]+\.vercel\.app\/?$/i.test(repo.vercel)) return;
  card.dataset.vercel = repo.vercel;
  const actions = card.querySelector('.card-actions');
  if (!actions || [...actions.querySelectorAll('a')].some(a => a.href.replace(/\/$/, '') === repo.vercel.replace(/\/$/, ''))) return;
  const link = makeLink('▲ Vercel', repo.vercel, 'text-link');
  link.title = 'Open production deployment on Vercel';
  actions.append(link);
}
function addRepositoryCard(repo) {
  const key = repo.fullName.toLowerCase();
  if (repositoryCards.has(key)) {
    const card = repositoryCards.get(key);
    if (repo.language) card.dataset.language = repo.language;
    card.dataset.category = categoryFor(repo, card.dataset.category);
    setProjectHomepage(card, repo.homepage);
    addDeploymentLink(card, repo);
    return card;
  }
  const card = document.createElement('article');
  card.className = 'project-card repository-card';
  card.dataset.mediaKey = key.split('/')[1];
  if (repo.language) card.dataset.language = repo.language;
  setProjectHomepage(card, repo.homepage);
  card.dataset.category = categoryFor(repo, /^(Java)$/i.test(repo.language) ? 'java' : /^C#$/i.test(repo.language) ? 'dotnet' : /^Python$/i.test(repo.language) ? 'python' : /^Dart$/i.test(repo.language) ? 'mobile' : /^(HTML|JavaScript|TypeScript|CSS)$/i.test(repo.language) ? 'web' : 'repository');

  const body = document.createElement('div');
  body.className = 'project-body';
  const category = document.createElement('p');
  category.className = 'card-category';
  category.textContent = repo.language || 'GitHub repository';
  const title = document.createElement('h3');
  title.textContent = repo.name;
  body.append(category, title);
  if (repo.description) {
    const description = document.createElement('p');
    description.textContent = repo.description;
    body.append(description);
  }
  const actions = document.createElement('div');
  actions.className = 'card-actions';
  actions.append(makeLink('View on GitHub', 'https://github.com/' + repo.fullName, 'text-link'));
  if (card.dataset.homepage) actions.append(makeLink(card.dataset.category === 'game' ? 'Play game' : 'Open live project', card.dataset.homepage, 'text-link'));
  body.append(actions);
  card.append(body);
  addDeploymentLink(card, repo);
  addExploreButton(card);
  setCardCover(card);
  projectCards.push(card);
  repositoryCards.set(key, card);
  projectGrid.append(card);
  return card;
}

async function loadGitHubProjects() {
  try {
    const response = await fetch('projects-feed.json', { cache: 'no-cache' });
    if (!response.ok) return;
    const feed = await response.json();
    const validName = /^[a-z\d-]+\/[\w.-]+$/i;
    for (const repo of feed.repositories) {
      if (repo.visibility !== 'private' && repo.private !== true && validName.test(repo.fullName)) addRepositoryCard(repo);
    }
    if (feed.pins?.length) {
      pinnedCards = [...new Set(feed.pins.filter((name) => validName.test(name)).map((name) =>
        addRepositoryCard({ fullName: name, name: name.split('/')[1] })
      ))];
      if (!pinnedCards.length) pinnedCards = null;
    }
    showProjects(filters.querySelector('[aria-pressed="true"]'));
  } catch {
    // The curated project cards are available without the GitHub feed.
  }
}
async function loadProjectMedia() {
  try {
    const response = await fetch('project-media.json');
    if (!response.ok) return;
    projectMedia = await response.json();
    for (const card of projectCards) setCardCover(card);
  } catch {
    // Explore actions and existing artwork are still available.
  }
}
loadGitHubProjects();
loadProjectMedia();

const technologyList = document.querySelector('#technology-list');
function revealTechnologyList() {
  if (location.hash === '#technology-list' || location.hash === '#stack') technologyList.open = true;
}
document.querySelector('a[href="#technology-list"]').addEventListener('click', () => {
  technologyList.open = true;
});
window.addEventListener('hashchange', revealTechnologyList);
revealTechnologyList();

function elevatorPreview(container) {
  container.innerHTML = `
    <h3>Destination dispatch preview</h3>
    <p class="demo-lede">Choose a floor to see how a sample three-zone system assigns your car.</p>
    <div class="floor-pad" role="group" aria-label="Destination floor"></div>
    <p class="demo-status" role="status">Select a floor to get your assignment.</p>`;

  const keypad = container.querySelector('.floor-pad');
  const status = container.querySelector('.demo-status');
  for (let floor = 2; floor <= 13; floor += 1) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = String(floor).padStart(2, '0');
    button.setAttribute('aria-label', `Floor ${floor}`);
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      keypad.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-pressed', 'true');
      const cars = [
        { label: 'A', max: 5 },
        { label: 'B', max: 9 },
        { label: 'C', max: 13 },
      ];
      const car = cars.find((zone) => floor <= zone.max);
      status.textContent = `Floor ${floor} · Take car ${car.label}`;
    });
    keypad.append(button);
  }
}

function numbersPreview(container) {
  container.innerHTML = `
    <h3>Try the generator</h3>
    <p class="demo-lede">Generate up to 60 randomly styled characters in this preview.</p>
    <form class="generator-form">
      <label for="item-count">Characters</label>
      <div class="generator-controls">
        <input id="item-count" type="number" inputmode="numeric" min="1" max="60" value="12" required>
        <button type="submit" class="button button-primary">Generate</button>
      </div>
    </form>
    <p class="demo-status" role="status"></p>
    <div class="generation-grid" role="group" aria-label="Generated characters"></div>`;

  const form = container.querySelector('form');
  const grid = container.querySelector('.generation-grid');
  const input = container.querySelector('input');
  const status = container.querySelector('.demo-status');
  const alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  function render(count) {
    const tiles = document.createDocumentFragment();
    for (let index = 0; index < count; index += 1) {
      const tile = document.createElement('span');
      tile.textContent = alphabet[Math.floor(Math.random() * alphabet.length)];
      tile.className = `tile-${Math.floor(Math.random() * 4)}`;
      tiles.append(tile);
    }
    grid.replaceChildren(tiles);
    status.textContent = count === 1 ? '1 character generated' : `${count} characters generated`;
  }
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const count = input.valueAsNumber;
    if (Number.isInteger(count) && count >= 1 && count <= 60) render(count);
  });
  render(input.valueAsNumber);
}

function plannerPreview(container) {
  container.innerHTML = `
    <h3>Try the task list</h3>
    <p class="demo-lede">Check off sample tasks to update today’s progress.</p>
    <ul class="task-list">
      <li><label><input type="checkbox"><span>Review Java notes</span></label></li>
      <li><label><input type="checkbox"><span>Finish a React component</span></label></li>
      <li><label><input type="checkbox"><span>Plan tomorrow’s study block</span></label></li>
    </ul>
    <progress class="preview-progress" value="0" max="3" aria-label="Sample task progress"></progress>
    <p class="demo-status" role="status">0 of 3 tasks complete</p>`;

  const tasks = container.querySelector('.task-list');
  const progress = container.querySelector('progress');
  const status = container.querySelector('.demo-status');
  tasks.addEventListener('change', () => {
    const completed = tasks.querySelectorAll(':checked').length;
    progress.value = completed;
    status.textContent = `${completed} of ${progress.max} tasks complete`;
  });
}

const maps = [
  ['Emerald Hollow', 'Search a quiet town for supplies and clues to a hidden route.'],
  ['Abandoned Residence', 'Investigate the house for supplies and a clue to the facility’s security system.'],
  ['Abandoned Facility', 'Venture into the restricted hall and decide how to get past Shadowfang.'],
  ['The Forgotten Floor', 'Find the override chip and work out the sequence needed to unlock the control room.'],
  ['Emergency Control Room', 'Start the five-minute countdown and complete the shutdown sequence.'],
];

function mapPreview(container) {
  container.innerHTML = `
    <h3>Explore the five maps</h3>
    <p class="demo-lede">Choose a map for a short, spoiler-free overview.</p>
    <div class="map-controls" role="group" aria-label="Game maps"></div>
    <div class="map-info" role="status"><b></b><p></p></div>`;

  const controls = container.querySelector('.map-controls');
  const mapTitle = container.querySelector('.map-info b');
  const mapDescription = container.querySelector('.map-info p');

  for (const [index, [name, description]] of maps.entries()) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = index + 1;
    button.setAttribute('aria-label', name);
    button.setAttribute('aria-pressed', String(index === 0));
    button.addEventListener('click', () => {
      controls.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-pressed', 'true');
      mapTitle.textContent = name;
      mapDescription.textContent = description;
    });
    controls.append(button);
  }
  [mapTitle.textContent, mapDescription.textContent] = maps[0];
}

function calendarPreview(container) {
  container.innerHTML = `
    <h3>Browse 2026</h3>
    <p class="demo-lede">Choose a month to see its Sunday-first layout and highlighted weekends.</p>
    <label class="month-control" for="month">
      Month
      <select id="month"></select>
    </label>
    <table class="month-table">
      <caption class="sr-only"></caption>
      <thead><tr></tr></thead>
      <tbody></tbody>
    </table>`;

  const select = container.querySelector('#month');
  const header = container.querySelector('thead tr');
  const body = container.querySelector('tbody');
  const caption = container.querySelector('caption');
  const year = 2026;
  const monthFormat = new Intl.DateTimeFormat('en-US', { month: 'long' });
  const months = Array.from({ length: 12 }, (_, index) => monthFormat.format(new Date(year, index)));
  for (const [index, month] of months.entries()) select.add(new Option(month, index));
  for (const day of ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']) {
    const heading = document.createElement('th');
    heading.scope = 'col';
    heading.textContent = day;
    header.append(heading);
  }

  function showMonth() {
    const month = Number(select.value);
    const first = new Date(year, month, 1).getDay();
    const last = new Date(year, month + 1, 0).getDate();
    const weeks = Math.ceil((first + last) / 7);

    caption.textContent = `${months[month]} ${year}`;
    body.replaceChildren();
    for (let week = 0; week < weeks; week += 1) {
      const row = body.insertRow();
      for (let column = 0; column < 7; column += 1) {
        const cell = row.insertCell();
        const day = week * 7 + column - first + 1;
        if (day < 1 || day > last) continue;
        cell.textContent = day;
        if (column === 0 || column === 6) cell.classList.add('weekend');
      }
    }
  }

  select.addEventListener('change', showMonth);
  showMonth();
}

const socialDialog = document.querySelector('#social-dialog');
const socialTitle = document.querySelector('#social-title');
const socialEmail = document.querySelector('#social-email');
const contactAddress = socialEmail.getAttribute('href');
let socialOpener;

document.querySelector('.social-row').addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-platform]');
  if (!trigger) return;

  const platform = trigger.dataset.platform;
  const subject = encodeURIComponent(`Profile request | ${platform}`);
  const body = encodeURIComponent(`Hi Shahariar,\n\nI found your portfolio and would like to connect on ${platform}. Could you share your profile link?\n\nThanks!`);
  socialOpener = trigger;
  socialTitle.textContent = `Request ${platform} access`;
  socialEmail.href = `${contactAddress}?subject=${subject}&body=${body}`;
  socialDialog.showModal();
});

socialDialog.addEventListener('close', () => socialOpener?.focus({ preventScroll: true }));
