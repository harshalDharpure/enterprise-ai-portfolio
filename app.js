const grid = document.querySelector('#project-grid');
const search = document.querySelector('#project-search');
const sort = document.querySelector('#project-sort');
const resultCount = document.querySelector('#result-count');
let selectedFilter = 'All';
const projectIcons = {
  'bankos-ai': 'workflow', 'creditmind': 'chart-histogram', 'fraudgraph': 'search',
  'docutrust': 'document', 'omnibank': 'comments', 'corebank-nexus': 'refresh',
  'ModelRouteAI': 'route', 'modelforge': 'settings', 'evalops': 'check-circle',
  'sentinel-ai': 'shield', 'secureship-ai': 'rocket', 'qualitygrid': 'clipboard-check',
  'healthguard-ai': 'heart-rate', 'factorybrain': 'settings', 'enterprisemind': 'search-alt'
};

function render() {
  const query = search.value.trim().toLocaleLowerCase();
  const visible = projects.filter(project => {
    const info = projectDetails[project.repository];
    return (selectedFilter === 'All' || project.category === selectedFilter) && [project.name, project.description, project.category, ...(info ? info.tags : [])].some(value => value.toLocaleLowerCase().includes(query));
  });
  if (sort.value === 'name') visible.sort((a, b) => a.name.localeCompare(b.name));
  if (sort.value === 'category') visible.sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
  grid.replaceChildren();
  resultCount.textContent = `${visible.length} ${visible.length === 1 ? 'project' : 'projects'} to explore`;
  if (!visible.length) {
    const message = document.createElement('p');
    message.className = 'empty-state';
    message.textContent = 'No projects match your search. Try a different word or category.';
    grid.append(message);
    return;
  }
  visible.forEach(project => {
    const card = document.createElement('article'); card.className = 'card';
    const top = document.createElement('div'); top.className = 'card-top';
    const icon = document.createElement('span'); icon.className = 'card-icon'; icon.setAttribute('aria-hidden', 'true');
    const pictogram = document.createElement('i');
    pictogram.className = 'fi fi-rr-' + (projectIcons[project.repository] || 'apps');
    icon.append(pictogram);
    const category = document.createElement('span'); category.className = 'category'; category.textContent = project.category;
    top.append(icon, category);
    const nameParts = project.name.split(' — ');
    const title = document.createElement('h3'); title.textContent = nameParts[0];
    const subtitle = document.createElement('p'); subtitle.className = 'card-subtitle'; subtitle.textContent = nameParts[1] || '';
    const description = document.createElement('p'); description.className = 'card-description'; description.textContent = project.description;
    const status = document.createElement('span'); status.className = 'card-status'; status.textContent = project.status;
    const info = projectDetails[project.repository];
    const preview = document.createElement('details'); preview.className = 'card-preview';
    const summary = document.createElement('summary'); summary.textContent = 'What you can explore'; preview.append(summary);
    if (info) {
      const tags = document.createElement('div'); tags.className = 'preview-tags';
      info.tags.forEach(value => { const tag = document.createElement('span'); tag.textContent = value; tags.append(tag); });
      preview.append(tags);
      [['Try it', info.try], ['How it works', info.method], ['Keep in mind', info.limit]].forEach(([label, value]) => {
        const paragraph = document.createElement('p');
        const strong = document.createElement('strong'); strong.textContent = label + ': ';
        const content = document.createElement('span'); content.textContent = value;
        paragraph.append(strong, content); preview.append(paragraph);
      });
    }
    const actions = document.createElement('div'); actions.className = 'card-actions';
    if (project.demo) {
      const demo = document.createElement('a'); demo.className = 'demo-link'; demo.href = project.demo; demo.textContent = 'Open demo ↗'; demo.setAttribute('aria-label', `Open ${project.name} demo`); actions.append(demo);
    }
    const repository = document.createElement('a'); repository.className = 'repo-link'; repository.href = 'https://github.com/harshalDharpure/' + project.repository; repository.textContent = 'GitHub'; repository.setAttribute('aria-label', `View ${project.name} repository on GitHub`); actions.append(repository);
    card.append(top, title, subtitle, description, status, preview, actions); grid.append(card);
  });
}
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(item => { item.classList.remove('active'); item.setAttribute('aria-pressed', 'false'); });
  selectedFilter = button.dataset.filter; button.classList.add('active'); button.setAttribute('aria-pressed', 'true'); render();
}));
search.addEventListener('input', render);
sort.addEventListener('change', render);
render();
