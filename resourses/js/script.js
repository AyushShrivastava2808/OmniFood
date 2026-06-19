// FIX: force page to start at top on refresh
window.onbeforeunload = function () {
  window.scrollTo(0, 0);
};
window.scrollTo(0, 0);
// ================= SCROLL REVEAL =================
document.addEventListener("DOMContentLoaded", () => {
  // Reveal sections
  document.querySelectorAll("section, header, footer").forEach(el => {
    el.classList.add("reveal");
  });

  // Stagger inside rows (cards/cols)
  document.querySelectorAll(".row").forEach(row => {
    // If row has multiple columns/cards, stagger them
    if (row.querySelectorAll(".col, .box, .plan-box, li").length >= 2) {
      row.classList.add("reveal-stagger");
    }
  });

  const targets = document.querySelectorAll(".reveal, .reveal-stagger");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("show");
    });
  }, { threshold: 0.15 });

  targets.forEach(t => observer.observe(t));
});