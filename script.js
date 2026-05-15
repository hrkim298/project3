/* =============================================
   GitHub Finder - 메인 JavaScript
   GitHub API를 활용한 사용자 검색 앱

   [데이터 흐름]
   1. 사용자가 검색창에 GitHub 사용자명 입력
   2. 검색 버튼 클릭 → handleSearch() 실행
   3. validateInput() → 입력값 유효성 검사
   4. fetchUser() → 사용자 정보 API 요청
   5. fetchRepos() → 저장소 목록 API 요청
   6. renderProfile() → 프로필 화면 렌더링
   7. renderRepos() → 저장소 목록 화면 렌더링
   ============================================= */


/* =============================================
   DOM 요소 선택
   - HTML에서 필요한 요소들을 미리 변수에 저장
   ============================================= */
const searchInput   = document.getElementById('search-input');    // 검색 입력창
const searchBtn     = document.getElementById('search-btn');      // 검색 버튼
const messageSection = document.getElementById('message-section'); // 메시지 영역 섹션
const messageEl     = document.getElementById('message');          // 메시지 텍스트
const profileSection = document.getElementById('profile-section'); // 프로필 영역 섹션
const reposSection  = document.getElementById('repos-section');    // 저장소 영역 섹션
const reposList     = document.getElementById('repos-list');       // 저장소 카드 목록


/* =============================================
   GitHub API 엔드포인트 상수
   ============================================= */
const GITHUB_API_BASE = 'https://api.github.com';


/* =============================================
   유틸리티 함수들
   ============================================= */

/**
 * showMessage(text, type)
 * - 상태 메시지를 화면에 표시하는 함수
 * - type: 'loading' | 'error' | 'info'
 *
 * @param {string} text - 표시할 메시지 내용
 * @param {string} type - 메시지 스타일 타입
 */
function showMessage(text, type = 'info') {
  // 메시지 텍스트 설정
  messageEl.textContent = text;

  // 기존 타입 클래스 제거 후 새 타입 클래스 추가
  messageEl.className = `message ${type}`;

  // 메시지 영역 표시
  messageSection.classList.remove('hidden');
}

/**
 * hideMessage()
 * - 상태 메시지 영역을 숨기는 함수
 */
function hideMessage() {
  messageSection.classList.add('hidden');
  messageEl.textContent = '';
  messageEl.className = 'message';
}

/**
 * clearUI()
 * - 이전 검색 결과를 모두 초기화하는 함수
 * - 새로운 검색 시작 전에 호출
 */
function clearUI() {
  // 프로필 영역 숨기고 내용 비우기
  profileSection.classList.add('hidden');
  profileSection.innerHTML = '';

  // 저장소 영역 숨기고 목록 비우기
  reposSection.classList.add('hidden');
  reposList.innerHTML = '';

  // 메시지 숨기기
  hideMessage();
}

/**
 * validateInput(username)
 * - 입력값 유효성을 검사하는 함수
 * - 빈 문자열이면 false 반환
 *
 * @param {string} username - 검사할 사용자명
 * @returns {boolean} 유효하면 true, 아니면 false
 */
function validateInput(username) {
  // trim()으로 앞뒤 공백 제거 후 빈 문자열인지 확인
  if (!username || username.trim() === '') {
    showMessage('사용자명을 입력해주세요.', 'error');
    return false;
  }
  return true;
}

/**
 * formatDate(dateString)
 * - ISO 날짜 문자열을 읽기 쉬운 형식으로 변환하는 함수
 * - 예: "2024-01-15T10:30:00Z" → "2024년 1월 15일"
 *
 * @param {string} dateString - ISO 형식의 날짜 문자열
 * @returns {string} 포맷된 날짜 문자열
 */
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}


/* =============================================
   API 요청 함수들
   - fetch + async/await 기반으로 구현
   ============================================= */

/**
 * fetchUser(username)
 * - GitHub API에서 사용자 정보를 가져오는 함수
 * - 엔드포인트: GET /users/{username}
 *
 * @param {string} username - 검색할 GitHub 사용자명
 * @returns {Object|null} 사용자 데이터 객체 또는 null (에러 시)
 */
async function fetchUser(username) {
  // API URL 구성
  const url = `${GITHUB_API_BASE}/users/${username}`;

  // fetch로 API 요청 (await로 응답 대기)
  const response = await fetch(url);

  // HTTP 상태 코드 확인
  if (response.status === 404) {
    // 404: 사용자를 찾을 수 없음
    throw new Error('NOT_FOUND');
  }

  if (!response.ok) {
    // 그 외 HTTP 에러 (403 Rate Limit 등)
    throw new Error(`API_ERROR_${response.status}`);
  }

  // 응답 본문을 JSON으로 파싱하여 반환
  const data = await response.json();
  return data;
}

/**
 * fetchRepos(username)
 * - GitHub API에서 저장소 목록을 가져오는 함수
 * - 엔드포인트: GET /users/{username}/repos?sort=updated
 * - 최근 업데이트 순으로 정렬된 결과를 받음
 *
 * @param {string} username - 검색할 GitHub 사용자명
 * @returns {Array} 저장소 데이터 배열
 */
async function fetchRepos(username) {
  // sort=updated: 최근 업데이트 순 정렬
  // per_page=10: 최대 10개만 가져오기
  const url = `${GITHUB_API_BASE}/users/${username}/repos?sort=updated&per_page=10`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`REPOS_ERROR_${response.status}`);
  }

  const data = await response.json();
  return data;
}


/* =============================================
   렌더링 함수들
   - API 응답 데이터를 DOM에 출력
   ============================================= */

/**
 * renderProfile(user)
 * - 사용자 프로필 정보를 화면에 렌더링하는 함수
 * - profileSection에 HTML을 동적으로 생성하여 삽입
 *
 * @param {Object} user - GitHub API에서 받은 사용자 데이터
 */
function renderProfile(user) {
  /*
   * user 객체에서 필요한 데이터 추출
   * - avatar_url: 프로필 이미지 URL
   * - login: GitHub 사용자명 (아이디)
   * - name: 실제 이름 (없을 수도 있음)
   * - bio: 소개글 (없을 수도 있음)
   * - html_url: GitHub 프로필 페이지 URL
   * - followers: 팔로워 수
   * - following: 팔로잉 수
   * - public_repos: 공개 저장소 수
   */
  const {
    avatar_url,
    login,
    name,
    bio,
    html_url,
    followers,
    following,
    public_repos,
    public_gists,  // 공개 Gist 수
    company,       // 회사/소속 (없으면 null)
    blog,          // 개인 블로그/링크 (없으면 빈 문자열)
    location,      // 지역 (없으면 null)
    created_at     // GitHub 가입일 (ISO 날짜 문자열)
  } = user;

  // innerHTML로 프로필 카드 HTML 생성
  // 템플릿 리터럴(백틱)을 사용하여 동적 데이터 삽입
  profileSection.innerHTML = `
    <div class="profile-card">

      <!-- 프로필 이미지 -->
      <img
        class="profile-avatar"
        src="${avatar_url}"
        alt="${login}의 프로필 이미지"
      />

      <!-- 프로필 정보 -->
      <div class="profile-info">

        <!-- 이름: name이 있으면 name, 없으면 login 표시 -->
        <h2 class="profile-name">${name || login}</h2>

        <!-- 사용자명 (login) -->
        <p class="profile-login">@${login}</p>

        <!-- 소개글: bio가 있을 때만 표시 -->
        ${bio ? `<p class="profile-bio">${bio}</p>` : ''}

        <!-- 추가 프로필 정보 (값이 있는 항목만 조건부 렌더링) -->
        <div class="profile-meta-list">
          ${company  ? `<p class="profile-meta">🏢 ${company}</p>` : ''}
          ${location ? `<p class="profile-meta">📍 ${location}</p>` : ''}
          ${blog     ? `<p class="profile-meta">🔗 <a href="${blog}" target="_blank" rel="noopener noreferrer">${blog}</a></p>` : ''}
          ${created_at ? `<p class="profile-meta">📅 GitHub 가입일: ${formatDate(created_at)}</p>` : ''}
        </div>

        <!-- 통계 배지 (팔로워, 팔로잉, 저장소 수, Gist 수) -->
        <div class="profile-stats">
          <span class="stat-badge">
            팔로워 <strong>${followers.toLocaleString()}</strong>
          </span>
          <span class="stat-badge">
            팔로잉 <strong>${following.toLocaleString()}</strong>
          </span>
          <span class="stat-badge">
            저장소 <strong>${public_repos.toLocaleString()}</strong>
          </span>
          <span class="stat-badge">
            Gists <strong>${public_gists.toLocaleString()}</strong>
          </span>
        </div>

        <!-- GitHub 프로필 링크 버튼 -->
        <a
          class="profile-link"
          href="${html_url}"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub에서 보기 →
        </a>

      </div>
    </div>
  `;

  // 프로필 영역 표시 (hidden 클래스 제거)
  profileSection.classList.remove('hidden');
}

/**
 * renderRepos(repos)
 * - 저장소 목록을 화면에 렌더링하는 함수
 * - 각 저장소를 카드 형태로 reposList에 추가
 *
 * @param {Array} repos - GitHub API에서 받은 저장소 배열
 */
function renderRepos(repos) {
  // 저장소가 없는 경우 처리
  if (!repos || repos.length === 0) {
    reposList.innerHTML = '<p class="message info">공개 저장소가 없습니다.</p>';
    reposSection.classList.remove('hidden');
    return;
  }

  // 기존 목록 초기화
  reposList.innerHTML = '';

  // 각 저장소 데이터를 카드로 변환하여 추가
  repos.forEach(repo => {
    /*
     * repo 객체에서 필요한 데이터 추출
     * - name: 저장소 이름
     * - description: 저장소 설명 (없을 수도 있음)
     * - html_url: 저장소 GitHub 링크
     * - updated_at: 마지막 업데이트 날짜
     */
    /*
     * repo 객체에서 필요한 데이터 추출
     * - stargazers_count : 스타(⭐)를 누른 사용자 수
     * - watchers_count   : 저장소를 watching 중인 사용자 수
     * - forks_count      : 포크(🍴)된 횟수
     */
    const { name, description, html_url, updated_at,
            stargazers_count, watchers_count, forks_count } = repo;

    // 저장소 카드 요소 생성
    const card = document.createElement('div');
    card.className = 'repo-card';

    // 카드 내용 HTML 설정
    card.innerHTML = `
      <!-- 저장소 이름 (링크) -->
      <div class="repo-name">
        <a href="${html_url}" target="_blank" rel="noopener noreferrer">
          ${name}
        </a>
      </div>

      <!-- 저장소 설명: 있으면 표시, 없으면 안내 문구 -->
      <p class="repo-description ${description ? '' : 'no-desc'}">
        ${description || '설명이 없습니다.'}
      </p>

      <!-- 마지막 업데이트 날짜 -->
      <p class="repo-meta">
        마지막 업데이트: ${formatDate(updated_at)}
      </p>

      <!-- 저장소 통계 영역 -->
      <!-- stargazers_count: 스타 수 / watchers_count: 워처 수 / forks_count: 포크 수 -->
      <div class="repo-stats">
        <span class="repo-stat repo-stat--stars" title="Stars">⭐ ${stargazers_count.toLocaleString()}</span>
        <span class="repo-stat repo-stat--watchers" title="Watchers">👀 ${watchers_count.toLocaleString()}</span>
        <span class="repo-stat repo-stat--forks" title="Forks">🍴 ${forks_count.toLocaleString()}</span>
      </div>
    `;

    // 카드를 목록에 추가
    reposList.appendChild(card);
  });

  // 저장소 영역 표시
  reposSection.classList.remove('hidden');
}


/* =============================================
   메인 검색 핸들러
   - 검색 전체 흐름을 제어하는 함수
   ============================================= */

/**
 * handleSearch()
 * - 검색 버튼 클릭 시 실행되는 메인 함수
 * - async/await를 사용하여 비동기 흐름을 순차적으로 처리
 *
 * [실행 순서]
 * 1. 입력값 가져오기 및 유효성 검사
 * 2. 이전 결과 초기화
 * 3. 로딩 메시지 표시
 * 4. 사용자 정보 API 요청
 * 5. 저장소 목록 API 요청
 * 6. 화면 렌더링
 * 7. 에러 처리
 */
async function handleSearch() {
  // ── 1단계: 입력값 가져오기 ──
  const username = searchInput.value.trim();

  // ── 2단계: 유효성 검사 ──
  // validateInput이 false를 반환하면 에러 메시지가 표시되고 함수 종료
  if (!validateInput(username)) {
    return;
  }

  // ── 3단계: 이전 결과 초기화 ──
  clearUI();

  // ── 4단계: 로딩 상태 표시 ──
  showMessage('🔍 검색 중입니다...', 'loading');

  // 검색 버튼 비활성화 (중복 클릭 방지)
  searchBtn.disabled = true;

  try {
    // ── 5단계: 사용자 정보 API 요청 ──
    // await: fetchUser가 완료될 때까지 기다림
    const user = await fetchUser(username);

    // ── 6단계: 저장소 목록 API 요청 ──
    const repos = await fetchRepos(username);

    // ── 7단계: 로딩 메시지 숨기기 ──
    hideMessage();

    // ── 8단계: 화면 렌더링 ──
    renderProfile(user);  // 프로필 카드 렌더링
    renderRepos(repos);   // 저장소 목록 렌더링

  } catch (error) {
    // ── 에러 처리 ──
    // try 블록에서 에러가 발생하면 catch로 이동

    if (error.message === 'NOT_FOUND') {
      // 404 에러: 사용자를 찾을 수 없음
      showMessage('❌ 사용자를 찾을 수 없습니다. 사용자명을 다시 확인해주세요.', 'error');
    } else if (error.message.startsWith('API_ERROR_403')) {
      // 403 에러: API 요청 한도 초과
      showMessage('⚠️ API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요.', 'error');
    } else if (error.name === 'TypeError') {
      // 네트워크 연결 오류
      showMessage('🌐 네트워크 연결을 확인해주세요.', 'error');
    } else {
      // 그 외 알 수 없는 에러
      showMessage('⚠️ 오류가 발생했습니다. 잠시 후 다시 시도해주세요.', 'error');
    }

    // 에러 발생 시 콘솔에도 출력 (개발자 디버깅용)
    console.error('검색 오류:', error);

  } finally {
    // ── finally: 성공/실패 관계없이 항상 실행 ──
    // 검색 버튼 다시 활성화
    searchBtn.disabled = false;
  }
}


/* =============================================
   이벤트 리스너 등록
   - 사용자 인터랙션 처리
   ============================================= */

// 검색 버튼 클릭 이벤트
searchBtn.addEventListener('click', handleSearch);

// Enter 키 입력 이벤트 (검색창에서 Enter 누르면 검색 실행)
searchInput.addEventListener('keydown', function(event) {
  // event.key가 'Enter'인 경우에만 검색 실행
  if (event.key === 'Enter') {
    handleSearch();
  }
});
