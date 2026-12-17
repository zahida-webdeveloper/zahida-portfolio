// =========================================
// 1. MOBILE MENU (hamburger button)
// =========================================
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
  navLinks.classList.remove("open");
  menuBtn.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}

menuBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.classList.toggle("open", isOpen);
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// link par click karne par menu band ho jaye
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// menu ke bahar click karne par ya Escape dabane par band ho jaye
document.addEventListener("click", (event) => {
  if (!event.target.closest(".navbar")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// =========================================
// 2. SCROLL REVEAL (sections scroll par dikhen)
// =========================================
const revealItems = document.querySelectorAll(".card, .section-title");

revealItems.forEach((item) => item.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // ek hi baar chale
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => observer.observe(item));

// =========================================
// 3. FOOTER YEAR (apne aap update)
// =========================================
document.getElementById("year").textContent = new Date().getFullYear();