// Omer F Lasania - video gallery
"use strict";

const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

const tiktokProfile = "https://www.tiktok.com/@omerflasaniaking";
["subscribeLink", "aboutFollow"].forEach((id) => {
  const link = document.getElementById(id);
  if (!link) return;
  link.href = tiktokProfile;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

// Keep the supplied TikTok links as reliable fallbacks. TikTok's oEmbed
// endpoint is cross-origin and may block browser fetches on GitHub Pages;
// do not hide the designed thumbnail cards while that preview is unavailable.
const cards = Array.from(document.querySelectorAll(".video-card"));
cards.forEach((card) => {
  const thumb = card.querySelector(".thumb");
  if (!thumb) return;
  thumb.setAttribute("aria-label", "Open this video on TikTok");
});

// Search, category filters, visible count, and empty state
const videoGrid = document.getElementById("videoGrid");
const filters = document.getElementById("filters");
if (videoGrid && filters) {
  const allCards = Array.from(videoGrid.querySelectorAll(".video-card"));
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
    allCards.forEach((card) => {
      const category = card.dataset.category || "";
      const matches = (activeFilter === "all" || category === activeFilter) &&
        (!query || card.textContent.toLocaleLowerCase().includes(query));
      card.hidden = !matches;
      if (matches) visible++;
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
