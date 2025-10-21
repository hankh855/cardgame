# 🎴 카드 뒤집기 게임

가장 간단한 웹 기술(HTML, CSS, JavaScript)로 만든 카드 뒤집기 게임입니다. Supabase를 활용해 점수 저장 및 리더보드 기능을 제공합니다.

## 🎮 게임 특징

- **3가지 난이도**: 쉬움(2x2), 보통(3x3), 어려움(4x4)
- **3가지 테마**: 이모지, 숫자, 기호
- **실시간 점수 시스템**: 시간과 이동 횟수 기반 점수 계산
- **리더보드**: 난이도별 최고 점수 순위
- **게임 통계**: 전체 및 난이도별 상세 통계
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 지원
- **아름다운 애니메이션**: 카드 뒤집기, 매칭 효과

## 🚀 시작하기

### 로컬에서 실행

1. 프로젝트 클론 또는 다운로드
2. 웹 서버에서 실행 (예: Live Server, Python HTTP 서버 등)
3. 브라우저에서 `index.html` 열기

### 온라인 배포

- **Vercel**: `vercel --prod`
- **Netlify**: 드래그 앤 드롭으로 배포
- **GitHub Pages**: GitHub 저장소에서 Pages 활성화

## 🎯 게임 방법

1. **게임 시작**: "게임 시작" 버튼 클릭
2. **카드 뒤집기**: 두 개의 카드를 클릭하여 뒤집기
3. **매칭**: 같은 기호의 카드 쌍을 찾기
4. **완료**: 모든 카드를 매칭하면 게임 완료
5. **점수 저장**: 플레이어 이름을 입력하여 점수 저장

## 🏆 점수 시스템

- **시간 보너스**: 빠를수록 높은 점수 (5분 기준)
- **이동 보너스**: 적은 이동으로 완료할수록 높은 점수
- **난이도 가중치**: 
  - 쉬움: 1배
  - 보통: 1.5배
  - 어려움: 2배

## 🛠 기술 스택

### 프론트엔드
- **HTML5**: 게임 구조
- **CSS3**: 스타일링 및 애니메이션
- **Vanilla JavaScript**: 게임 로직

### 백엔드/데이터베이스
- **Supabase**: PostgreSQL + Auth + Real-time
- **Supabase JavaScript Client**: 데이터베이스 연동

## 📁 프로젝트 구조

```
card-flip-game/
├── index.html          # 메인 게임 페이지
├── style.css           # 스타일링 및 애니메이션
├── script.js           # 게임 로직 및 Supabase 연동
└── README.md           # 프로젝트 설명
```

## 🗄 데이터베이스 스키마

### game_scores 테이블
- `id`: 기본 키
- `player_name`: 플레이어 이름
- `score`: 게임 점수
- `moves`: 총 이동 횟수
- `time_seconds`: 게임 소요 시간 (초)
- `difficulty`: 게임 난이도 (easy, medium, hard)
- `game_mode`: 게임 모드 (classic)
- `created_at`: 생성 시간

## 🎨 커스터마이징

### 새로운 카드 테마 추가
1. `script.js`의 `cardThemes` 객체에 새 테마 추가
2. HTML의 `theme-select`에 새 옵션 추가
3. CSS에 새 테마 스타일 추가

### 새로운 난이도 추가
1. `script.js`의 `difficulties` 객체에 새 난이도 추가
2. HTML의 `difficulty-select`에 새 옵션 추가
3. CSS에 새 격자 크기 스타일 추가

## ⌨️ 키보드 단축키

- **스페이스바**: 게임 시작 (대기 상태에서)
- **Ctrl/Cmd + R**: 게임 재시작
- **ESC**: 모달 닫기

## 📱 반응형 디자인

- **모바일**: 터치 친화적 인터페이스
- **태블릿**: 적절한 카드 크기
- **데스크톱**: 마우스 호버 효과

## 🔧 개발자 도구

브라우저 콘솔에서 `window.game`을 통해 게임 인스턴스에 접근할 수 있습니다.

```javascript
// 게임 상태 확인
console.log(window.game.gameState);

// 게임 재시작
window.game.resetGame();

// 통계 보기
window.game.showStats();
```

## 🐛 알려진 이슈

- 현재는 로컬 스토리지 백업 기능이 없습니다
- 오프라인 모드에서는 점수 저장이 불가능합니다

## 🚀 향후 개선 계획

- [ ] 사용자 인증 시스템
- [ ] 소셜 로그인 (Google, GitHub)
- [ ] 실시간 멀티플레이어
- [ ] 더 많은 카드 테마
- [ ] 사운드 효과
- [ ] PWA 지원
- [ ] 다국어 지원

## 📄 라이선스

MIT License

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 생성해 주세요.

---

**즐거운 게임 되세요! 🎮**

