document.addEventListener("DOMContentLoaded", () => {
  console.log("✅ Website loaded successfully");

  // Fade-in effect on scroll
  const elements = document.querySelectorAll(".fade-in");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationDelay = "0.2s";
        entry.target.classList.add("animate");
      }
    });
  }, { threshold: 0.1 });

  elements.forEach(el => observer.observe(el));
});
