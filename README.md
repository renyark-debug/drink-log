# DRINK LOG 웹앱 MVP

## Windows에서 실행
압축을 푼 뒤 `index.html`을 더블클릭하면 PC 브라우저에서 바로 테스트할 수 있습니다.

## iPhone에서 실행
1. 폴더 내용을 HTTPS 정적 호스팅에 올립니다.
2. iPhone Safari에서 접속합니다.
3. 공유 메뉴 → **홈 화면에 추가**를 선택합니다.
4. 가로 화면으로 돌려 사용합니다.

같은 Wi-Fi에서 임시 테스트하려면 Windows 터미널에서 폴더로 이동해 `py -m http.server 8000` 실행 후, iPhone Safari에서 `http://PC의-로컬-IP:8000`으로 접속하세요. HTTPS가 아닌 로컬 주소에서는 PWA 설치/오프라인 기능이 제한될 수 있습니다.

## 포함 기능
- 소주/맥주 별도 카운터를 숫자 대신 잔 그림으로 표시, 잔 추가 및 취소
- 소주 7잔=1병, 맥주 3잔=500ml 1병 환산을 병 그림의 채움으로 표시
- 음주 시작/종료, 기록 조회
- 브라우저 localStorage 저장, 숫자 전환 애니메이션, 가로 중심 반응형 UI

기록은 해당 브라우저에만 저장되며 클라우드 동기화는 없습니다. 이 프로젝트는 웹앱 MVP이며 App Store용 네이티브 앱이나 서명된 IPA는 아닙니다.

## 디자인 방향
업로드한 소주병 참고 이미지처럼 따뜻한 크림색 배경, 초록색 소주병 일러스트, 부드러운 파스텔 색상의 플랫 드로잉 스타일을 적용했습니다.

## 아이폰 홈 화면에 앱처럼 붙이기 (GitHub Pages, 무료)
1. github.com/new 에서 저장소 이름 `drink-log`, **Public**으로 만들고 README는 체크하지 않습니다.
2. 저장소 화면에서 **uploading an existing file** 링크를 눌러 이 폴더 파일 전부(index.html, manifest.webmanifest, sw.js, 아이콘 3개)를 끌어다 놓고 Commit 합니다.
3. 저장소 **Settings → Pages** 에서 Branch를 `main` / `/(root)` 로 두고 Save 합니다.
4. 1~2분 뒤 `https://renyark-debug.github.io/drink-log/` 주소가 생깁니다.
5. 아이폰 Safari에서 그 주소를 열고 **공유 → 홈 화면에 추가** 하면 소주병·맥주잔 아이콘으로 앱처럼 실행됩니다.

주의: GitHub Pages 무료 주소는 공개 주소입니다. 앱 자체는 누구나 열 수 있지만, 음주 기록은 각자 브라우저에만 저장되고 남에게 보이지 않습니다.
