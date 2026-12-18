// 1. Club Meeting Reminder Toggle
const toggleNoticeBtn = document.getElementById("toggleNoticeBtn");
const extraNotice = document.getElementById("extraNotice");

if (toggleNoticeBtn && extraNotice) {
  toggleNoticeBtn.addEventListener("click", () => {
    const isHidden = extraNotice.classList.toggle("hidden");
    toggleNoticeBtn.textContent = isHidden
      ? "Show Club Meeting Reminder"
      : "Hide Club Meeting Reminder";
  });
}

// 2. Dark Mode Toggle (with localStorage persistence)
const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("mlsa-theme") === "dark") {
  document.body.classList.add("dark-mode");
  if (themeToggle) themeToggle.textContent = "Light Mode";
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
    localStorage.setItem("mlsa-theme", isDark ? "dark" : "light");
  });
}

// 3. FAQ Accordion
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const questionBtn = item.querySelector(".faq-question");
  const icon = item.querySelector(".faq-icon");

  questionBtn.addEventListener("click", () => {
    const isOpen = item.classList.toggle("open");
    if (icon) icon.textContent = isOpen ? "−" : "+";
  });
});