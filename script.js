const toggleBtn = document.getElementById("toggleNoticeBtn");
const extraNotice = document.getElementById("extraNotice");

toggleBtn.addEventListener("click", () => {
  const isHidden = extraNotice.classList.contains("hidden");
  extraNotice.classList.toggle("hidden");
  toggleBtn.textContent = isHidden
    ? "Hide Club Meeting Reminder"
    : "Show Club Meeting Reminder";
});