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
      <a class="card" href="${p.url}" target="_blank" rel="noopener noreferrer">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <span class="arrow" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.5 12.5L12.5 3.5M12.5 3.5H5.5M12.5 3.5V10.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
      </a>`
    )
    .join("");
}

renderLinks();
renderProjects();
