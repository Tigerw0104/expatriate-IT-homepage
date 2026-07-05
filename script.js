const header = document.querySelector(".site-header");
const localTime = document.querySelector("#local-time");
const filterButtons = document.querySelectorAll(".filter-button");
const journalCards = document.querySelectorAll(".journal-card");

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 24);
}

function updateMalaysiaTime() {
  const formatter = new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Kuala_Lumpur",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

  localTime.textContent = formatter.format(new Date());
}

function setActiveFilter(selectedButton) {
  const filter = selectedButton.dataset.filter;

  filterButtons.forEach((button) => {
    button.classList.toggle("active", button === selectedButton);
    button.setAttribute("aria-pressed", String(button === selectedButton));
  });

  journalCards.forEach((card) => {
    const shouldShow = filter === "all" || card.dataset.category === filter;
    card.classList.toggle("hidden", !shouldShow);
  });
}

filterButtons.forEach((button) => {
  button.setAttribute("aria-pressed", String(button.classList.contains("active")));
  button.addEventListener("click", () => setActiveFilter(button));
});

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();
updateMalaysiaTime();
setInterval(updateMalaysiaTime, 1000);
