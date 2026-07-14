function renderLinks() {
  const container = document.getElementById("links");
  if (!links.length) return;
  container.innerHTML = links
    .map(l => `<a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`)
    .join("");
}

function renderProjects() {
  const container = document.getElementById("projects");
  container.innerHTML = projects
    .map(
      p => `
      <a class="project-card" href="${p.url}" target="_blank" rel="noopener noreferrer">
        <h2>${p.title}</h2>
        <p>${p.description}</p>
      </a>`
    )
    .join("");
}

renderLinks();
renderProjects();
