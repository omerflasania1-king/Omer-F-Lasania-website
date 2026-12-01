
// Omer F Lasania - Website JavaScript

// Automatic current year
const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// TikTok profile
const tiktokProfile = 'https://www.tiktok.com/@omerflasaniaking';

['subscribeLink', 'aboutFollow'].forEach(id => {
  const link = document.getElementById(id);
  if (link) {
    link.href = tiktokProfile;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
});

// Add video search box automatically
const videoGrid = document.getElementById('videoGrid');
const filters = document.getElementById('filters');

if (videoGrid && filters) {
  const searchBox = document.createElement('input');

  searchBox.type = 'search';
  searchBox.id = 'videoSearch';
  searchBox.placeholder = 'Search videos by title or category...';
  searchBox.setAttribute('aria-label', 'Search videos');

  searchBox.style.width = '100%';
  searchBox.style.padding = '14px';
  searchBox.style.margin = '15px 0';
  searchBox.style.borderRadius = '10px';
  searchBox.style.border = '1px solid #ccc';
  searchBox.style.fontSize = '16px';

  filters.parentNode.insertBefore(searchBox, filters);

  let activeFilter = 'all';

  function updateVideos() {
    const search = searchBox.value.toLowerCase().trim();

    document.querySelectorAll('.video-card').forEach(card => {
      const category = card.dataset.category || '';
      const content = card.textContent.toLowerCase();

      const matchesCategory =
        activeFilter === 'all' || category === activeFilter;

      const matchesSearch = content.includes(search);

      card.style.display =
        matchesCategory && matchesSearch ? '' : 'none';
    });
  }

  searchBox.addEventListener('input', updateVideos);

  filters.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
      filters.querySelectorAll('button').forEach(item => {
        item.classList.remove('active');
      });

      button.classList.add('active');
      activeFilter = button.dataset.filter || 'all';

      updateVideos();
    });
  });
}
