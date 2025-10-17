// Animasi muncul saat scroll
const sections = document.querySelectorAll("section");

function revealSections() {
  const trigger = window.innerHeight / 1.2;
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < trigger) {
      sec.classList.add("show");
    }
  });
}
window.addEventListener("scroll", revealSections);
revealSections();

// Tombol ke atas
const btnTop = document.getElementById("btnTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    btnTop.style.display = "block";
  } else {
    btnTop.style.display = "none";
  }
});
btnTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Mode gelap / terang
const toggle = document.getElementById("toggleMode");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  if (document.body.classList.contains("dark")) {
    toggle.textContent = "☀️ Mode Terang";
  } else {
    toggle.textContent = "🌙 Mode Gelap";
  }
});
