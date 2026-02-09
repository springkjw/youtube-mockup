# YouTube 목업 사이트

순수 HTML, CSS, JavaScript만으로 만든 유튜브 UI 목업 프로젝트입니다.

## 프로젝트 소개

- **대상**: 구름 풀스택 과정 수강생
- **기술 스택**: HTML5, CSS3, Vanilla JavaScript (프레임워크 없음)
- **테마**: 라이트 모드
- **레이아웃**: 데스크톱 웹 (유튜브 스타일 2단 레이아웃)

## 페이지 구성

| 페이지 | 파일 | 설명 |
|--------|------|------|
| 홈 | `home.html` | 카테고리 칩 필터링 + 비디오 그리드 + Shorts |
| 검색 | `search.html` | URL 파라미터 검색 + 실시간 필터링 |
| 채널 | `channel.html` | 배너 + 채널 정보 + 탭 + 동영상 그리드 |

## 주요 기능

- **카테고리 필터링**: 칩 클릭 시 카테고리별 동영상 필터링
- **사이드바 토글**: 햄버거 버튼으로 240px ↔ 72px 전환
- **실시간 검색**: 제목 + 채널명 + 설명 다중 필드 검색
- **채널 페이지**: URL 파라미터로 채널별 동영상 필터링
- **탭 전환**: 채널 페이지 탭 UI

## 실행 방법

```bash
# 프로젝트 폴더로 이동
cd youtube-mockup

# 로컬 서버 실행 (아래 중 택 1)
python3 -m http.server 8080
# 또는 VS Code의 Live Server 확장 사용

# 브라우저에서 접속
# http://localhost:8080
```

## 디렉토리 구조

```
youtube-mockup/
├── index.html          → home.html 리다이렉트
├── home.html           홈 (피드)
├── search.html         검색 결과
├── channel.html        채널 페이지
├── css/
│   ├── reset.css       브라우저 기본 스타일 초기화
│   ├── variables.css   유튜브 색상/폰트/간격 CSS 변수
│   ├── common.css      헤더 + 사이드바 + 메인 레이아웃
│   ├── home.css        카테고리 칩, 비디오 그리드, Shorts
│   ├── search.css      검색 결과 리스트
│   └── channel.css     배너, 채널 프로필, 동영상 그리드
├── js/
│   ├── common.js       공통 유틸리티 + 사이드바 토글
│   ├── home.js         카테고리 필터링, 비디오/Shorts 렌더링
│   ├── search.js       검색 결과 렌더링, 실시간 필터링
│   └── channel.js      채널 정보, 동영상 그리드, 탭 전환
├── data/
│   ├── videos.json     동영상 데이터 (15개)
│   ├── channels.json   채널 데이터 (5개)
│   ├── shorts.json     Shorts 데이터 (10개)
│   └── categories.json 카테고리 칩 목록 (12개)
├── components/
│   ├── layout.html     공통 레이아웃 데모
│   └── video-card.html 비디오 카드 데모
└── README.md
```

## 학습 포인트

### HTML
- 시맨틱 태그 (`header`, `nav`, `main`, `section`, `article`)
- 접근성 (`aria-label`, `alt`)

### CSS
- CSS 변수 (`:root`, `var()`)
- CSS Grid (`auto-fill`, `minmax()`)
- `aspect-ratio` (16:9, 9:16)
- `position: sticky` vs `position: fixed`
- `-webkit-line-clamp` (멀티라인 말줄임)
- `transition` (사이드바 애니메이션)
- CSS 형제 선택자 (`~`)

### JavaScript
- `fetch` API + JSON 데이터 로딩
- `Promise.all` (병렬 데이터 로딩)
- `Array.filter` (카테고리/검색 필터링)
- `URLSearchParams` (URL 파라미터 처리)
- 이벤트 위임 (Event Delegation)
- `classList.toggle` (상태 전환)
- 템플릿 리터럴 (동적 HTML 생성)

## 테스트 URL 예시

- 홈: `home.html`
- 검색: `search.html?q=코딩`
- 채널: `channel.html?id=channel1`
