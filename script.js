const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const dropdownToggles = Array.from(document.querySelectorAll(".dropdown-toggle"));

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });
}

dropdownToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const parent = toggle.closest(".has-dropdown");
    const isOpen = parent.classList.contains("open");

    dropdownToggles.forEach((item) => {
      item.closest(".has-dropdown").classList.remove("open");
    });

    if (!isOpen) {
      parent.classList.add("open");
    }
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".has-dropdown")) {
    dropdownToggles.forEach((toggle) => {
      toggle.closest(".has-dropdown").classList.remove("open");
    });
  }
});

const current = window.location.pathname.replace(/\\/g, "/").toLowerCase();
const navLinks = Array.from(document.querySelectorAll(".nav-list a[href]"));
let best = null;
let bestLen = -1;

navLinks.forEach((link) => {
  const href = link.getAttribute("href");
  if (!href || href.startsWith("#")) {
    return;
  }
  let targetPath;
  try {
    targetPath = new URL(href, window.location.href).pathname.replace(/\\/g, "/").toLowerCase();
  } catch {
    return;
  }
  if (current.indexOf(targetPath) !== -1 && targetPath.length > bestLen) {
    best = link;
    bestLen = targetPath.length;
  }
});

if (best) {
  best.classList.add("active");
  const dropdown = best.closest(".has-dropdown");
  if (dropdown) {
    const btn = dropdown.querySelector(".dropdown-toggle");
    if (btn) {
      btn.classList.add("active");
    }
  }
}
