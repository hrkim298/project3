# GitHub Finder

> GitHub API를 활용한 사용자 검색 웹앱

---

## 📌 프로젝트 소개

### 프로젝트 목적

이 프로젝트는 단순 UI 복제가 아닌, **GitHub REST API와 실제로 통신하고 응답 데이터를 기반으로 화면을 구성하는 것**을 목적으로 합니다.

- GitHub API 연동 방법 학습 (`fetch` + `async/await`)
- DOM 조작 기반 동적 렌더링 구현 학습
- 함수 분리 구조와 예외 처리 패턴 학습
- 외부 프레임워크 없이 Vanilla JavaScript만으로 구현

### 주요 기능 설명

| 기능 | 설명 |
|---|---|
| 사용자 검색 | GitHub 사용자명 입력 후 버튼 클릭 또는 Enter 키로 검색 |
| 프로필 출력 | 프로필 이미지, 이름, 소개글, 회사, 지역, 블로그 링크, 가입일 표시 |
| 통계 배지 | 팔로워 / 팔로잉 / Public Repos / Public Gists 수치 표시 |
| 저장소 목록 | 최근 업데이트 순 저장소 최대 10개 카드 형태로 출력 |
| 저장소 통계 | 각 저장소의 Stars ⭐ / Watchers 👀 / Forks 🍴 수치 배지 표시 |
| 예외 처리 | 빈 입력 / 404 사용자 없음 / API 오류 / 네트워크 오류 / 로딩 상태 처리 |
| 반응형 레이아웃 | 모바일(480px) / 태블릿(768px) 대응 |

---

## 🛠 기술 스택

### HTML
- 시맨틱 태그 구조 (`header`, `main`, `section`, `footer`)
- 4개 영역으로 구성: 검색창 / 상태 메시지 / 프로필 / 저장소 목록

### CSS
- CSS 변수(`:root`)를 활용한 색상 및 크기 관리
- Flexbox 기반 레이아웃
- 카드 UI 스타일 (box-shadow, border-radius)
- 반응형 미디어 쿼리 (`@media`)
- hover 트랜지션 효과

### JavaScript
- Vanilla JavaScript (외부 라이브러리 없음)
- `fetch` API + `async/await` 비동기 처리
- DOM 조작 기반 동적 렌더링 (`innerHTML`, `createElement`, `appendChild`)
- 함수 분리 구조로 역할별 코드 관리
- `try/catch/finally` 기반 예외 처리

### 사용 API

| API | 엔드포인트 | 설명 |
|---|---|---|
| GitHub REST API v3 | `GET /users/{username}` | 사용자 정보 조회 |
| GitHub REST API v3 | `GET /users/{username}/repos?sort=updated&per_page=10` | 저장소 목록 조회 |

---

## 📋 요구사항 및 프롬프트 정리

### 구현 요구사항 정리

- HTML / CSS / Vanilla JavaScript 기반으로 구현
- `fetch` API + `async/await` 사용
- DOM 조작 기반 렌더링 (외부 프레임워크 사용 금지)
- 함수 분리 방식으로 코드 구조화
- 초보자가 이해하기 쉽도록 주석 포함
- 카드 UI 스타일 + 반응형 레이아웃 기본 적용

### 기능별 프롬프트 작성 내용

**① 초기 구현**
- `index.html`, `style.css`, `app.js` 3개 파일 구조로 생성
- 검색창 / 상태 메시지 / 프로필 / 저장소 목록 4개 영역 구성
- GitHub API 연동 및 데이터 렌더링 구현 요청

**② 저장소 통계 추가**
- 각 저장소 카드에 Stars(`stargazers_count`) / Watchers(`watchers_count`) / Forks(`forks_count`) 출력 요청
- API 필드 주석 포함 요청

**③ 추가 프로필 정보 출력**
- `company`, `blog`, `location`, `created_at` 조건부 렌더링 요청
- 값이 없는 항목(`null`)은 출력하지 않도록 처리
- 통계 영역에 `public_gists` 항목 추가 요청

### UI 수정 요청 사항

- 헤더를 단순 텍스트 구조로 변경 (불필요한 장식 요소 제거)
- 저장소 통계 항목을 단순 텍스트에서 **배지(badge) UI**로 개선
  - Stars: 노란색 계열 배지
  - Watchers: 파란색 계열 배지
  - Forks: 초록색 계열 배지
  - hover 시 `translateY(-2px)` + `brightness(0.93)` 효과 적용

### 기능 개선 및 추가 요청 내용

- 저장소 카드 하단에 통계 영역 추가 (Stars / Watchers / Forks)
- 프로필 카드에 추가 정보 영역 추가 (🏢 회사, 📍 지역, 🔗 블로그, 📅 가입일)
- 통계 배지에 Public Gists 항목 추가 (기존 3개 → 4개)

### 오류 수정 관련 프롬프트 기록

**점검 요청 항목:**
1. HTML `id` 속성과 JavaScript `getElementById()` 선택자 철자 불일치 여부
2. `await` 키워드 누락으로 인한 Promise 객체 반환 오류 여부
3. 배열(Array)과 객체(Object)의 접근 방식 혼용 여부

**점검 결과:** 세 가지 오류 유형 모두 코드에 존재하지 않음 확인

---

## 📁 코드 구조 설명

### 폴더 구조

```
project3/
├── index.html    # HTML 기본 구조 및 DOM 영역 정의
├── style.css     # 카드 UI 스타일 및 반응형 레이아웃
└── script.js     # GitHub API 연동 및 DOM 렌더링 로직
```

### 파일별 역할 설명

| 파일 | 역할 |
|---|---|
| `index.html` | 검색창, 상태 메시지, 프로필, 저장소 목록 4개 섹션 정의. JavaScript에서 동적으로 내용을 채울 수 있도록 id 속성 부여 |
| `style.css` | CSS 변수 기반 색상 관리, 카드 UI 스타일, Flexbox 레이아웃, 반응형 미디어 쿼리, 배지 스타일 정의 |
| `script.js` | DOM 요소 선택, GitHub API 요청, 응답 데이터 렌더링, 예외 처리, 이벤트 리스너 등록 |

### 주요 함수 및 기능 설명

| 함수 | 역할 |
|---|---|
| `validateInput(username)` | 입력값 유효성 검사. 빈 문자열이면 에러 메시지 표시 후 `false` 반환 |
| `fetchUser(username)` | `GET /users/{username}` API 요청. 404 시 `NOT_FOUND` 에러 throw |
| `fetchRepos(username)` | `GET /users/{username}/repos?sort=updated&per_page=10` API 요청 |
| `renderProfile(user)` | user 객체 데이터를 프로필 카드 HTML로 변환하여 DOM에 삽입 |
| `renderRepos(repos)` | repos 배열을 순회하며 저장소 카드를 생성하여 DOM에 추가 |
| `showMessage(text, type)` | 상태 메시지 표시. type: `loading` / `error` / `info` |
| `hideMessage()` | 상태 메시지 영역 숨김 |
| `clearUI()` | 이전 검색 결과(프로필, 저장소, 메시지) 초기화 |
| `formatDate(dateString)` | ISO 날짜 문자열을 `ko-KR` 형식으로 변환 |
| `handleSearch()` | 검색 전체 흐름 제어. `async/await` + `try/catch/finally` 구조 |

---

## 🔧 추가 수정 사항 정리 / 트러블슈팅

### 발생한 문제 정리

**문제 1: 저장소 통계 정보 미출력**
- 저장소 카드에 Stars / Watchers / Forks 수치가 표시되지 않음

**문제 2: 통계 배지 가독성 저하**
- 통계 항목이 단순 텍스트로만 표시되어 시각적 구분이 어려움

**문제 3: 프로필 카드 정보 부족**
- 기본 정보(이름, 소개글, 팔로워/팔로잉/저장소)만 표시되고 추가 정보 없음

### 원인 분석

| 문제 | 원인 |
|---|---|
| 저장소 통계 미출력 | `renderRepos()` 함수에서 `stargazers_count`, `watchers_count`, `forks_count` 필드를 구조 분해 할당하지 않았고, 카드 HTML에 통계 영역이 없었음 |
| 배지 가독성 저하 | `.repo-stats span`에 배경색, 테두리, padding 등 배지 스타일이 적용되지 않았음 |
| 프로필 정보 부족 | `company`, `blog`, `location`, `created_at`, `public_gists` 필드를 추출하지 않았고 렌더링 코드가 없었음 |

### 해결 방법

**문제 1 해결:**
- `renderRepos()` 함수의 구조 분해 할당에 `stargazers_count`, `watchers_count`, `forks_count` 추가
- 카드 HTML 하단에 `.repo-stats` 통계 영역 추가

**문제 2 해결:**
- 각 통계 `<span>`에 `repo-stat--stars`, `repo-stat--watchers`, `repo-stat--forks` 개별 클래스 부여
- CSS에서 색상별 배지 스타일 정의 (배경색, 테두리, border-radius, padding)
- hover 시 `translateY(-2px)` + `filter: brightness(0.93)` 효과 추가

**문제 3 해결:**
- `renderProfile()` 구조 분해 할당에 5개 필드 추가
- `.profile-meta-list` 영역에 조건부 렌더링 적용 (값이 `null`이거나 빈 문자열이면 출력 안 함)
- 통계 배지에 `public_gists` 항목 추가

### 수정된 기능 정리

- ✅ 저장소 카드에 Stars / Watchers / Forks 통계 배지 추가
- ✅ 통계 배지 색상별 UI 개선 (노란색 / 파란색 / 초록색)
- ✅ 프로필 카드에 회사, 지역, 블로그 링크, 가입일 조건부 출력
- ✅ 통계 영역에 Public Gists 항목 추가

---

## 📝 프로젝트 전체 요약

### 구현 완료 기능 요약

- [x] GitHub 사용자명 검색 (버튼 클릭 / Enter 키)
- [x] 사용자 프로필 카드 렌더링 (이미지, 이름, 소개글, 추가 정보)
- [x] 팔로워 / 팔로잉 / Public Repos / Public Gists 통계 배지
- [x] 최근 업데이트 순 저장소 목록 (최대 10개)
- [x] 저장소별 Stars / Watchers / Forks 색상 배지
- [x] 빈 입력 / 404 / API 오류 / 네트워크 오류 예외 처리
- [x] 로딩 상태 메시지 표시
- [x] 반응형 레이아웃 (모바일 / 태블릿)

### 프로젝트 핵심 내용 정리

- **API 연동**: GitHub REST API v3를 `fetch` + `async/await`로 비동기 요청
- **데이터 흐름**: 입력 → 유효성 검사 → API 요청 → JSON 파싱 → DOM 렌더링
- **함수 분리**: 역할별로 함수를 분리하여 유지보수 가능한 구조 구현
- **예외 처리**: HTTP 상태 코드별 에러 분기 + `try/catch/finally` 패턴
- **조건부 렌더링**: API 응답에서 `null`인 필드는 화면에 출력하지 않음
- **배지 UI**: 저장소 통계를 색상별 배지로 시각화하여 가독성 향상

### 3줄 요약

1. GitHub 사용자명을 검색하면 `fetch` API로 GitHub REST API에 요청하여 사용자 정보와 저장소 목록을 받아온다.
2. 받아온 JSON 데이터를 DOM 조작으로 프로필 카드와 저장소 카드에 동적으로 렌더링하며, 값이 없는 필드는 조건부로 숨긴다.
3. 빈 입력, 존재하지 않는 사용자, API 오류 등 다양한 예외 상황을 `try/catch/finally`로 처리하여 사용자에게 적절한 메시지를 표시한다.
