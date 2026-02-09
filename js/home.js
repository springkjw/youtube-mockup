/* ========================================
   home.js - 카테고리 필터링, 비디오 그리드, Shorts 렌더링
   ======================================== */
let allVideos = [];
let currentCategory = 'all';

// ── 카테고리 칩 렌더링 ──
function renderCategories(categories) {
  const bar = document.getElementById('category-bar');
  if (!bar) return;

  bar.innerHTML = categories.map(cat => `
    <button class="category-chip ${cat.id === currentCategory ? 'category-chip--active' : ''}"
            data-category="${cat.id}">
      ${cat.label}
    </button>
  `).join('');
}

// ── 카테고리 필터 이벤트 ──
function initCategoryFilter() {
  const bar = document.getElementById('category-bar');
  if (!bar) return;

  bar.addEventListener('click', (e) => {
    const chip = e.target.closest('.category-chip');
    if (!chip) return;

    currentCategory = chip.dataset.category;

    // 활성 칩 변경
    bar.querySelectorAll('.category-chip').forEach(c => c.classList.remove('category-chip--active'));
    chip.classList.add('category-chip--active');

    // 필터링 + 재렌더링
    const filtered = currentCategory === 'all'
      ? allVideos
      : allVideos.filter(v => v.category === currentCategory);

    renderVideoGrid(filtered);
  });
}

// ── 비디오 그리드 렌더링 ──
function renderVideoGrid(videos) {
  const grid = document.getElementById('video-grid');
  if (!grid) return;

  if (videos.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--color-gray); padding: 40px;">해당 카테고리의 동영상이 없습니다.</p>';
    return;
  }

  grid.innerHTML = videos.map(video => `
    <article class="video-card">
      <div class="video-card__thumbnail">
        <img src="${video.thumbnail}" alt="${video.title}" loading="lazy">
        <span class="video-card__duration">${video.duration}</span>
      </div>
      <div class="video-card__info">
        <a href="channel.html?id=${video.channelId}">
          <img src="${video.channelAvatar}" alt="${video.channelName}" class="video-card__avatar">
        </a>
        <div class="video-card__details">
          <h3 class="video-card__title">${video.title}</h3>
          <a href="channel.html?id=${video.channelId}" class="video-card__channel">
            ${video.channelName}
            ${video.isVerified ? '<span class="verified-badge">✓</span>' : ''}
          </a>
          <div class="video-card__meta">
            ${formatViews(video.views)} · ${getRelativeTime(video.uploadDate)}
          </div>
        </div>
      </div>
    </article>
  `).join('');
}

// ── Shorts 렌더링 ──
function renderShorts(shorts) {
  const grid = document.getElementById('shorts-grid');
  if (!grid) return;

  grid.innerHTML = shorts.map(short => `
    <article class="shorts-card">
      <div class="shorts-card__thumbnail">
        <img src="${short.thumbnail}" alt="${short.title}" loading="lazy">
        <div class="shorts-card__overlay">
          <h3 class="shorts-card__title">${short.title}</h3>
          <div class="shorts-card__views">${formatViews(short.views)}</div>
        </div>
      </div>
    </article>
  `).join('');
}

// ── 초기화 ──
document.addEventListener('DOMContentLoaded', async () => {
  try {
    const [categories, videos, shorts] = await Promise.all([
      fetchJSON('data/categories.json'),
      fetchJSON('data/videos.json'),
      fetchJSON('data/shorts.json')
    ]);

    allVideos = videos;

    renderCategories(categories);
    initCategoryFilter();
    renderVideoGrid(videos);
    renderShorts(shorts);
  } catch (error) {
    console.error('데이터 로딩 실패:', error);
  }
});
