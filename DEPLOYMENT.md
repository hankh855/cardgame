# 🚀 배포 가이드

## 🔐 보안 설정

### Supabase 키 관리

1. **개발 환경**:
   ```bash
   # config.js 파일이 이미 설정되어 있습니다
   # 로컬 개발 시에는 그대로 사용하세요
   ```

2. **프로덕션 배포**:
   ```bash
   # config.prod.js를 config.js로 복사
   cp config.prod.js config.js
   ```

3. **환경 변수 사용 (Vercel/Netlify)**:
   ```bash
   # Vercel에서 환경 변수 설정
   VITE_SUPABASE_URL=https://eqrcxduppglellssgwmq.supabase.co
   VITE_SUPABASE_ANON_KEY=your_anon_key_here
   ```

## 🌐 배포 방법

### GitHub Pages
1. GitHub 저장소 → Settings → Pages
2. Source: "GitHub Actions" 선택
3. 자동 배포 완료

### Vercel
1. [vercel.com](https://vercel.com) 접속
2. GitHub 계정으로 로그인
3. "New Project" → 저장소 선택
4. Environment Variables 설정:
   - `VITE_SUPABASE_URL`: `https://eqrcxduppglellssgwmq.supabase.co`
   - `VITE_SUPABASE_ANON_KEY`: `your_anon_key_here`
5. "Deploy" 클릭

### Netlify
1. [netlify.com](https://netlify.com) 접속
2. GitHub 저장소 연결
3. Build settings:
   - Build command: (비워두기)
   - Publish directory: (비워두기)
4. Environment variables 설정
5. "Deploy site" 클릭

## 🔒 보안 주의사항

- ✅ `config.js`는 `.gitignore`에 포함되어 Git에 업로드되지 않습니다
- ✅ 프로덕션 키는 환경 변수로 관리하세요
- ✅ Supabase RLS(Row Level Security)가 활성화되어 있습니다
- ✅ Anonymous key는 공개되어도 안전하지만, 보안을 위해 분리했습니다

## 📝 배포 후 확인사항

1. 게임이 정상적으로 로드되는지 확인
2. 점수 저장 기능 테스트
3. 리더보드 기능 테스트
4. 모바일 반응형 확인
5. HTTPS 연결 확인
