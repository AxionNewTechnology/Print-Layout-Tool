const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

// Replace the placeholder GitHub URL below after creating your repository and release.
const githubReleaseUrl = "https://github.com/axionnewtechnology/Print-Layout-Tool/releases/latest/download/Axion-Print-Layout-Tool-Setup-1.0.0.exe";
const downloadButton = document.getElementById("download-button");
const warning = document.getElementById("download-warning");
if (!githubReleaseUrl.includes("REPLACE_WITH_")) {
  downloadButton.href = githubReleaseUrl;
  warning.hidden = true;
} else {
  downloadButton.addEventListener("click", event => {
    event.preventDefault();
    warning.scrollIntoView({ behavior: "smooth", block: "center" });
    warning.classList.add("notice");
  });
}
