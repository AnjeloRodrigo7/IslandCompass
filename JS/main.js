/* Shared site components and responsive navigation */
async function loadComponent(targetId, filePath) {
  const target = document.getElementById(targetId);
  if (!target) return;
  try {
    const response = await fetch(filePath);
    if (!response.ok) throw new Error(`Unable to load ${filePath}: ${response.status}`);
    target.innerHTML = await response.text();
  } catch (error) {
    console.error(error);
    target.innerHTML = `<p class="component-error">This shared component could not load. Run the site with VS Code Live Server.</p>`;
  }
}
document.addEventListener("DOMContentLoaded", async () => {
  await Promise.all([
    loadComponent("site-header-placeholder", "components/navbar.html"),
    loadComponent("site-footer-placeholder", "components/footer.html")
  ]);
  const toggle = document.getElementById("siteMenuToggle");
  const links = document.getElementById("siteNavLinks");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      const icon = toggle.querySelector("i");
      if (icon) icon.className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    });
  }
  let current = location.pathname.split("/").pop() || "index.html";
  if (current.startsWith("details-")) current = "destination.html";   // detail pages belong to Destinations
  if (current === "gallery1.html") current = "explore.html";           // Explore Sri Lanka belongs to Explore Trips
  document.querySelectorAll(".site-nav-links a").forEach(link => {
    if (link.getAttribute("href") === current) link.setAttribute("aria-current", "page");
  });
  const year = document.getElementById("footerYear");
  if (year) year.textContent = new Date().getFullYear();
});
