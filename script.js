// Omer F Lasania - Website JavaScript
"use strict";

// Footer year
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// TikTok profile links
const tiktokProfile = "https://www.tiktok.com/@omerflasaniaking";
["subscribeLink", "aboutFollow"].forEach((id) => {
  const link = document.getElementById(id);
  if (!link) return;
  link.href = tiktokProfile;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

// Search, category filters, visible count, and empty state
const videoGrid = document.getElementById("videoGrid");
const filters = document.getElementById("filters");

if (videoGrid && filters) {
  const cards = Array.from(videoGrid.querySelectorAll(".video-card"));
  const searchBox = document.createElement("input");
  searchBox.type = "search";
  searchBox.id = "videoSearch";
  searchBox.placeholder = "Search videos...";
  searchBox.setAttribute("aria-label", "Search videos by title");
  searchBox.autocomplete = "off";
  searchBox.className = "video-search";
  filters.parentNode.insertBefore(searchBox, filters);

  const status = document.createElement("p");
  status.className = "video-status";
  status.setAttribute("aria-live", "polite");
  filters.parentNode.insertBefore(status, videoGrid);

  const empty = document.createElement("p");
  empty.className = "video-empty";
  empty.textContent = "No videos match your search. Try another word or choose All videos.";
  empty.hidden = true;
  videoGrid.insertAdjacentElement("afterend", empty);

  let activeFilter = "all";

  function updateVideos() {
    const query = searchBox.value.toLocaleLowerCase().trim();
    let visible = 0;

    cards.forEach((card) => {
      const category = card.dataset.category || "";
      const text = card.textContent.toLocaleLowerCase();
      const categoryMatch = activeFilter === "all" || category === activeFilter;
      const searchMatch = !query || text.includes(query);
      const show = categoryMatch && searchMatch;
      card.hidden = !show;
      if (show) visible += 1;
    });

    status.textContent = visible + (visible === 1 ? " video" : " videos") + " shown";
    empty.hidden = visible !== 0;
  }

  searchBox.addEventListener("input", updateVideos);

  filters.querySelectorAll("button").forEach((button) => {
    button.setAttribute("aria-pressed", button.classList.contains("active") ? "true" : "false");
    button.addEventListener("click", () => {
      filters.querySelectorAll("button").forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
      activeFilter = button.dataset.filter || "all";
      updateVideos();
    });
  });

  updateVideos();
}
