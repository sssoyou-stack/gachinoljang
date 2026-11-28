# 가치놀장 협동조합 공식 홈페이지

보령 기반 로컬기획 협동조합 가치놀장의 홈페이지입니다. 축제·공간·상품·나들이(관광)·배움(교육)·알림(홍보) 6가지 "판"을 소개하고 프로젝트 상담 신청으로 연결합니다.

- **대상 고객**: 지자체·공공기관, 기업, 로컬 브랜드·소상공인, 마을·주민 조직
- **배포 주소**: https://gachinoljang.vercel.app (Vercel Hobby, `main`에 푸시하면 자동 배포)
- **저장소**: https://github.com/sssoyou-stack/gachinoljang
- **기획 자료**: `../1주차 수업내용/` (Concept.md, Design.md, 기획안.md, 포트폴리오 PDF). 이 저장소에는 올리지 않음

## 페이지

| 파일 | 역할 |
|---|---|
| `index.html` | 메인. 히어로, 숫자, 6가지 판, 일하는 방식, 고객 유형, 협업 기관 |
| `about.html` | 소개. 협동조합 이야기, 팀원 |
| `services.html` | 서비스. 6가지 판 상세 (`#festival` `#space` `#product` `#tour` `#edu` `#promo`) |
| `works.html` | 실적 |
| `contact.html` | 문의·상담 신청 |
| `style.css` / `script.js` | 공통 스타일 / 모바일 메뉴 등 |
| `404.html` | 없는 주소로 들어왔을 때 보이는 페이지 (경로는 `/`로 시작) |
| `images/` | 웹용 사진 (영어 소문자 파일명) |
| `images/logo.png` · `logo-light.png` | 메인 로고 (밝은 배경용 · 어두운 푸터용) |
| `images/favicon-*.png` | 브라우저 탭 아이콘 (ㄱㅈ★ 마크) |
| `images/character/kkachi-*.png` | 캐릭터 가치까치 6가지 자세 (hooray 만세 · hello 안녕 · shy 부끄부끄 · persimmon 감 지키기 · surprise 깜짝 · wiggle 씰룩씰룩) |
| `files/gachinoljang-portfolio.pdf` | 포트폴리오 다운로드 |

헤더·푸터는 각 HTML 파일에 같은 코드로 들어 있습니다. 수정할 때는 5개 파일을 모두 고칩니다.

## 디자인 규칙

- 색상: Seashell `#FFECE3` (배경) · Sky Blue `#CCE9FA` (보조 면) · Tangelo `#FA4E02` (버튼·강조) · Chocolate Brown `#49261E` (진한 면·글자)
- 폰트: Pretendard (제목 800~900, 본문 400~500), 본문 17px 이상, 모바일 16px 이상, 줄간격 1.7
- 레이아웃: 최대 폭 1200px, 카드 모서리 20px, 알약형 버튼
- 캐릭터: 몸통이 브라운이라 브라운 섹션 위에 그대로 두지 않음. 하늘색 배경이 아니면 `kk-badge`(하늘색 원)를 함께 씀
- 캐릭터 동작 클래스: `kk-sway`(흔들흔들) · `kk-hop`(통통) · `kk-shake`(깜짝 떨기) · `kk-wiggle`(씰룩) · `kk-peeker`(빼꼼). 원본 그림: `../가치놀장협동조합 메인 케릭터.png`

## 내용 원칙

- 숫자·후기·연락처는 지어내지 않습니다. 모르는 값은 `[확인 필요]`로 둡니다.
- 실적 숫자가 있는 페이지에는 고지문을 유지합니다: "수록 성과는 가치놀장 팀원들이 보령시농촌신활력플러스사업추진단에서 직접 기획·운영한 사업 실적입니다."

## 수정 방법

1. 수정 → 2. 로컬 브라우저에서 PC·모바일 확인 → 3. 커밋 (한국어 메시지) → 4. `main`에 푸시 → 5. Vercel 자동 배포 후 실제 주소에서 Ctrl+F5 확인

## 하지 말 것

- 비밀 키, 고객 명단, 계약서, 신분증, 복구 키 파일 업로드
- 이력 삭제 명령 (`git push --force`, `git reset --hard`)
- 오류가 났다고 Vercel 프로젝트를 새로 만들기
