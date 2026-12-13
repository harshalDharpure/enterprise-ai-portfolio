const grid = document.querySelector('#project-grid');
const search = document.querySelector('#project-search');
const resultCount = document.querySelector('#result-count');
let selectedFilter = 'All';

function render() {
  const query = search.value.trim().toLocaleLowerCase();
  const visible = projects.filter(project => (selectedFilter === 'All' || project.category === selectedFilter) && [project.name, project.description, project.category].some(value => value.toLocaleLowerCase().includes(query)));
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
    icon.textContent = project.category === 'Banking' ? '◈' : project.category === 'Platforms' ? '⌘' : '✳';
    const category = document.createElement('span'); category.className = 'category'; category.textContent = project.category;
    top.append(icon, category);
    const nameParts = project.name.split(' — ');
    const title = document.createElement('h3'); title.textContent = nameParts[0];
    const subtitle = document.createElement('p'); subtitle.className = 'card-subtitle'; subtitle.textContent = nameParts[1] || '';
    const description = document.createElement('p'); description.className = 'card-description'; description.textContent = project.description;
    const status = document.createElement('span'); status.className = 'card-status'; status.textContent = project.status;
    const actions = document.createElement('div'); actions.className = 'card-actions';
    if (project.demo) {
      const demo = document.createElement('a'); demo.className = 'demo-link'; demo.href = project.demo; demo.textContent = 'Open demo ↗'; demo.setAttribute('aria-label', `Open ${project.name} demo`); actions.append(demo);
    }
    const repository = document.createElement('a'); repository.className = 'repo-link'; repository.href = 'https://github.com/harshalDharpure/' + project.repository; repository.textContent = 'GitHub'; repository.setAttribute('aria-label', `View ${project.name} repository on GitHub`); actions.append(repository);
    card.append(top, title, subtitle, description, status, actions); grid.append(card);
  });
}
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(item => { item.classList.remove('active'); item.setAttribute('aria-pressed', 'false'); });
  selectedFilter = button.dataset.filter; button.classList.add('active'); button.setAttribute('aria-pressed', 'true'); render();
}));
search.addEventListener('input', render);
render();
