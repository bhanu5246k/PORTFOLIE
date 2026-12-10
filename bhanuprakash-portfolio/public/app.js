const projectsGrid = document.getElementById("projectsGrid");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

async function loadProjects() {
  try {
    const response = await fetch("/api/projects");
    if (!response.ok) throw new Error("Request failed");
    const projects = await response.json();
    if (!projects.length) {
      projectsGrid.innerHTML = '<div class="loading-card">Projects will appear here soon.</div>';
      return;
    }
    projectsGrid.innerHTML = projects.map(project => `
      <article class="project-card">
        <div class="project-top"><span class="project-category">${escapeHTML(project.category || "PROJECT")}</span><span class="project-year">${escapeHTML(project.year || "")}</span></div>
        <h3>${escapeHTML(project.title)}</h3>
        <p>${escapeHTML(project.description)}</p>
        ${project.highlights?.length ? `<ul class="project-highlights">${project.highlights.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>` : ""}
        <div class="project-tech">${(project.technologies || []).map(tech => `<span>${escapeHTML(tech)}</span>`).join("")}</div>
      </article>
    `).join("");
  } catch (_error) {
    projectsGrid.innerHTML = '<div class="loading-card">Unable to load projects. Check the server and database connection, then refresh.</div>';
  }
}

contactForm.addEventListener("submit", async event => {
  event.preventDefault();
  const submit = contactForm.querySelector("button[type=submit]");
  const payload = Object.fromEntries(new FormData(contactForm).entries());
  submit.disabled = true;
  submit.textContent = "Sending…";
  formStatus.textContent = "";
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Something went wrong.");
    formStatus.textContent = result.message;
    contactForm.reset();
  } catch (error) {
    formStatus.textContent = error.message || "Unable to send message. Please try again.";
  } finally {
    submit.disabled = false;
    submit.innerHTML = 'Send message <span>↗</span>';
  }
});

loadProjects();
