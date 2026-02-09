/* ========================================
   channel.js - 채널 정보, 동영상 그리드, 탭 전환
   ======================================== */

// ── URL에서 채널 ID 읽기 ──
function getChannelIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id') || 'channel1';
}

// ── 채널 배너 렌더링 ──
function renderChannelBanner(channel) {
  const banner = document.getElementById('channel-banner');
  if (!banner) return;

  banner.innerHTML = `<img src="${channel.banner}" alt="${channel.name} 배너" loading="lazy">`;
}

// ── 채널 프로필 렌더링 ──
function renderChannelInfo(channel) {
  const profile = document.getElementById('channel-profile');
  if (!profile) return;

  profile.innerHTML = `
    <img src="${channel.avatar}" alt="${channel.name}" class="channel-profile__avatar">
    <div class="channel-profile__info">
      <h1 class="channel-profile__name">
        ${channel.name}
        ${channel.isVerified ? '<span class="verified-badge">✓</span>' : ''}
      </h1>
      <div class="channel-profile__handle">${channel.handle}</div>
      <div class="channel-profile__stats">
        ${formatSubscribers(channel.subscribers)} · 동영상 ${channel.videoCount}개
      </div>
      <p class="channel-profile__description">${channel.description}</p>
    </div>
    <div class="channel-profile__actions">
      <button class="channel-profile__subscribe-btn">구독</button>
    </div>
  `;

  // 페이지 제목 업데이트
  document.title = `${channel.name} - YouTube`;
}

// ── 채널 동영상 그리드 렌더링 ──
function renderChannelVideos(videos) {
  const grid = document.getElementById('channel-video-grid');
  if (!grid) return;

  if (videos.length === 0) {
    grid.innerHTML = '<p class="channel-content__empty">동영상이 없습니다.</p>';
    return;
  }

  grid.innerHTML = videos.map(video => `
    <article class="video-card">
      <div class="video-card__thumbnail">
        <img src="${video.thumbnail}" alt="${video.title}" loading="lazy">
        <span class="video-card__duration">${video.duration}</span>
      </div>
      <div class="video-card__details">
        <h3 class="video-card__title">${video.title}</h3>
        <div class="video-card__meta">
          ${formatViews(video.views)} · ${getRelativeTime(video.uploadDate)}
        </div>
      </div>
    </article>
  `).join('');
}

// ── 탭 전환 ──
function initTabs() {
  const tabContainer = document.getElementById('channel-tabs');
  if (!tabContainer) return;

  tabContainer.addEventListener('click', (e) => {
    const tab = e.target.closest('.channel-tab');
    if (!tab) return;

    // 활성 탭 변경
    tabContainer.querySelectorAll('.channel-tab').forEach(t => t.classList.remove('channel-tab--active'));
    tab.classList.add('channel-tab--active');
  });
}

// ── 초기화 ──
document.addEventListener('DOMContentLoaded', async () => {
  try {
    const channelId = getChannelIdFromURL();

    const [channels, videos] = await Promise.all([
      fetchJSON('data/channels.json'),
      fetchJSON('data/videos.json')
    ]);

    // 채널 정보 찾기
    const channel = channels.find(c => c.id === channelId);
    if (!channel) {
      document.getElementById('channel-profile').innerHTML =
        '<p style="text-align: center; color: var(--color-gray); padding: 40px;">채널을 찾을 수 없습니다.</p>';
      return;
    }

    // 렌더링
    renderChannelBanner(channel);
    renderChannelInfo(channel);

    // 채널별 동영상 필터링
    const channelVideos = videos.filter(v => v.channelId === channelId);
    renderChannelVideos(channelVideos);

    // 탭 초기화
    initTabs();
  } catch (error) {
    console.error('데이터 로딩 실패:', error);
  }
});
