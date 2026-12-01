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

// Resolve each supplied TikTok share link through TikTok's public oEmbed
// endpoint. When TikTok returns a video ID, show its real thumbnail and
// load the official TikTok player when the visitor presses Play.
const cards = Array.from(document.querySelectorAll(".video-card"));
cards.forEach(async (card) => {
  const thumb = card.querySelector(".thumb");
  if (!thumb) return;
  const shareUrl = thumb.href;
  try {
    const endpoint = "https://www.tiktok.com/oembed?url=" + encodeURIComponent(shareUrl);
    const response = await fetch(endpoint);
    if (!response.ok) throw new Error("TikTok preview unavailable");
    const data = await response.json();
    // TikTok's current oEmbed response commonly returns an iframe URL or
    // embed_product_id rather than a [data-video-id] element.
    const parser = new DOMParser();
    const doc = parser.parseFromString(data.html || "", "text/html");
    const playerFrame = doc.querySelector('iframe[src*="/player/v1/"]');
    const playerMatch = playerFrame && playerFrame.getAttribute("src").match(/\\/player\\/v1\\/(\\d+)/);
    const blockquote = doc.querySelector("[data-video-id]");
    const videoId = data.embed_product_id ||
      (playerMatch && playerMatch[1]) ||
      (blockquote && blockquote.getAttribute("data-video-id"));
    if (data.thumbnail_url) {
      thumb.style.backgroundImage = "linear-gradient(#0002,#0005),url('" + data.thumbnail_url + "')";
      thumb.style.backgroundSize = "cover";
      thumb.style.backgroundPosition = "center";
      thumb.classList.add("has-thumbnail");
    }
    if (videoId) {
      thumb.dataset.videoId = videoId;
      thumb.setAttribute("aria-label", "Play TikTok video");
    }
  } catch (error) {
    // Keep the original TikTok link as a reliable fallback.
  }
});

document.addEventListener("click", (event) => {
  const thumb = event.target.closest(".thumb[data-video-id]");
  if (!thumb) return;
  event.preventDefault();
  if (thumb.querySelector("iframe")) return;
  const videoId = thumb.dataset.videoId;
  const frame = document.createElement("iframe");
  frame.src = "https://www.tiktok.com/player/v1/" + encodeURIComponent(videoId) + "?autoplay=1&loop=0";
  frame.title = "TikTok video player";
  frame.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture";
  frame.allowFullscreen = true;
  frame.loading = "lazy";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frame.style.cssText = "position:absolute;inset:0;width:100%;height:100%;border:0;background:#000";
  thumb.replaceChildren(frame);
  thumb.style.background = "#000";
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
