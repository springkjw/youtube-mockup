/* ========================================
   search.js - URLSearchParams, 검색 필터링, 결과 렌더링
   ======================================== */

let allVideos = [];

// ── URL에서 검색어 읽기 ──
function getSearchQuery() {
  const params = new URLSearchParams(window.location.search);
  return params.get('q') || '';
}

// ── 검색 결과 렌더링 ──
function renderSearchResults(videos) {
  const container = document.getElementById('search-results');
  if (!container) return;

  if (videos.length === 0) {
    container.innerHTML = '<p class="search-results__empty">검색 결과가 없습니다.</p>';
    return;
  }

  container.innerHTML = videos.map(video => `
    <article class="search-card">
      <div class="search-card__thumbnail">
        <img src="${video.thumbnail}" alt="${video.title}" loading="lazy">
        <span class="search-card__duration">${video.duration}</span>
      </div>
      <div class="search-card__info">
        <h3 class="search-card__title">${video.title}</h3>
        <div class="search-card__meta">
          ${formatViews(video.views)} · ${getRelativeTime(video.uploadDate)}
        </div>
        <a href="channel.html?id=${video.channelId}" class="search-card__channel">
          <img src="${video.channelAvatar}" alt="${video.channelName}" class="search-card__channel-avatar">
          <span class="search-card__channel-name">
            ${video.channelName}
            ${video.isVerified ? '<span class="verified-badge">✓</span>' : ''}
          </span>
        </a>
        <p class="search-card__description">${video.description}</p>
      </div>
    </article>
  `).join('');
}

// ── 다중 필드 검색 ──
function searchVideos(videos, query) {
  if (!query) return videos;
  const q = query.toLowerCase();
  return videos.filter(v =>
    v.title.toLowerCase().includes(q) ||
    v.channelName.toLowerCase().includes(q) ||
    v.description.toLowerCase().includes(q)
  );
}

// ── 실시간 입력 필터링 ──
function initSearch(videos) {
  const input = document.getElementById('search-input');
  if (!input) return;

  input.addEventListener('input', () => {
    const query = input.value.trim();
    const filtered = searchVideos(videos, query);
    renderSearchResults(filtered);
  });
}

// ── 초기화 ──
document.addEventListener('DOMContentLoaded', async () => {
  try {
    const videos = await fetchJSON('data/videos.json');
    allVideos = videos;

    // URL 파라미터에서 초기 검색어 가져오기
    const query = getSearchQuery();
    const input = document.getElementById('search-input');
    if (input && query) {
      input.value = query;
    }

    // 검색 결과 렌더링
    const filtered = searchVideos(videos, query);
    renderSearchResults(filtered);

    // 실시간 필터링 시작
    initSearch(videos);
  } catch (error) {
    console.error('데이터 로딩 실패:', error);
  }
});
