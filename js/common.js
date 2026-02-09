/* ========================================
   common.js - 공통 유틸리티 함수 + 사이드바 토글
   ======================================== */

// ── 데이터 로딩 ──
async function fetchJSON(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to fetch ${url}`);
  return response.json();
}



// ── 조회수 포맷 ──
function formatViews(num) {
  if (num >= 100000000) {
    return (num / 100000000).toFixed(1).replace(/\.0$/, '') + '억회';
  }
  if (num >= 10000) {
    return (num / 10000).toFixed(1).replace(/\.0$/, '') + '만회';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, '') + '천회';
  }
  return num + '회';
}

// ── 구독자수 포맷 ──
function formatSubscribers(num) {
  if (num >= 100000000) {
    return '구독자 ' + (num / 100000000).toFixed(1).replace(/\.0$/, '') + '억명';
  }
  if (num >= 10000) {
    return '구독자 ' + (num / 10000).toFixed(1).replace(/\.0$/, '') + '만명';
  }
  if (num >= 1000) {
    return '구독자 ' + (num / 1000).toFixed(1).replace(/\.0$/, '') + '천명';
  }
  return '구독자 ' + num + '명';
}

// ── 상대 시간 ──
function getRelativeTime(timestamp) {
  const now = new Date();
  const date = new Date(timestamp);
  const diffMs = now - date;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  const diffWeek = Math.floor(diffDay / 7);
  const diffMonth = Math.floor(diffDay / 30);
  const diffYear = Math.floor(diffDay / 365);

  if (diffYear > 0) return `${diffYear}년 전`;
  if (diffMonth > 0) return `${diffMonth}개월 전`;
  if (diffWeek > 0) return `${diffWeek}주 전`;
  if (diffDay > 0) return `${diffDay}일 전`;
  if (diffHour > 0) return `${diffHour}시간 전`;
  if (diffMin > 0) return `${diffMin}분 전`;
  return '방금 전';
}

// ── 사이드바 토글 ──
function initSidebar() {
  const menuBtn = document.getElementById('menu-btn');
  const sidebar = document.getElementById('sidebar');

  if (!menuBtn || !sidebar) return;

  menuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('sidebar--collapsed');
  });
}

// ── 검색 폼 ──
function initSearchForm() {
  const form = document.getElementById('search-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('.header__search-input');
    const query = input.value.trim();
    if (query) {
      window.location.href = `search.html?q=${encodeURIComponent(query)}`;
    }
  });
}

// ── DOM 준비 후 공통 초기화 ──
document.addEventListener('DOMContentLoaded', () => {
  initSidebar();
  initSearchForm();
});
