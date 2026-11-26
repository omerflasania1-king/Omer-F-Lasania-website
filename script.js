document.getElementById('year').textContent = new Date().getFullYear();
// Add your TikTok profile URL below, e.g. https://www.tiktok.com/@yourusername
const tiktokProfile = 'https://www.tiktok.com/@omerflasaniaking';
['subscribeLink','aboutFollow'].forEach(id => {
  const link = document.getElementById(id);
  if (tiktokProfile) link.href = tiktokProfile;
  else link.addEventListener('click', e => { e.preventDefault(); alert('Add your TikTok profile URL in script.js first.'); });
});
document.querySelectorAll('#filters button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('#filters button').forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.video-card').forEach(card => {
      card.style.display = filter === 'all' || card.dataset.category === filter ? '' : 'none';
    });
  });
});
