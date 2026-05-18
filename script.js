// Fade-in on scroll
const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade').forEach(f => observer.observe(f));
  
  // Dark mode toggle
  const toggle = document.getElementById("themeToggle");
  const html = document.documentElement;
  if (toggle) {
    toggle.addEventListener("click", () => {
      const cur = html.getAttribute("data-bs-theme");
      html.setAttribute("data-bs-theme", cur === "dark" ? "light" : "dark");
      toggle.textContent = cur === "dark" ? "Dark Mode" : "Light Mode";
    });
  }
  
  // Count-up animation for stat numbers
  document.querySelectorAll('.stat-num').forEach(num => {
    observer.observe(num.closest('.fade') || num);
  });
  function countUp(el) {
    if (el.dataset.done) return;
    el.dataset.done = true;
    const target = +el.dataset.target;
    let start = null;
    const step = ts => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / 1200, 1);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  }
  
  // Chart bar animation
  const sustainObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('show');
        const num = e.target.querySelector('.stat-num');
        if (num) countUp(num);
        e.target.querySelectorAll('.chart-bar').forEach(bar => {
          bar.style.width = bar.dataset.width + '%';
        });
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.sustain-stat, .sustain-chart-wrap').forEach(el => sustainObserver.observe(el));