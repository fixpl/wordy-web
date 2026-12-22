# Wordy Front (`site/front`)

초등·중등 영어 사전 + 3D 펫 육성 앱 **워디(Wordy)**의 공식 소개 및 Android APK 직접 다운로드 웹사이트입니다.
안드로이드 앱 배포 정책은 루트의 [docs/17-app-release.md](../../docs/17-app-release.md)를 따릅니다.

## 실행 및 빌드

```bash
pnpm install
pnpm sync:release   # android-app/release/latest.json(또는 Gradle)을 static/latest.json으로 동기화
pnpm dev            # 로컬 개발 서버
pnpm check          # TypeScript / Svelte 검사
pnpm build          # 정적 사이트 빌드 (build/)
pnpm preview        # 빌드 결과 미리보기
```

## 배포 & 버전 자동 동기화 흐름

1. [android-app/gradle.properties](../../android-app/gradle.properties)의 `wordy.siteUrl`에 Vercel 확정 도메인을 한 번만 입력합니다.
2. 새 버전을 낼 때는 `android-app/publish-release.sh` 한 번만 실행하면 아래가 순서대로 자동 처리됩니다.
   - `android-app/release.sh`로 정식 서명 APK(`Wordy-<버전>.apk`) 및 `latest.json` 생성·서명 검증
   - `gh release create`로 `fixpl/wordy-web` GitHub Releases(`v<버전>`)에 APK 자동 업로드 및 공개 링크 검증
   - `site/front/static/latest.json` 동기화 + `git commit & push` → Vercel 자동 재배포
3. `~/.wordy-release/phone-switch-*.apk`는 개발용→배포용 키 전환을 위한 개인 기기 전용 파일이므로 공개 배포하지 않습니다.
4. `vercel.json`이 정적 빌드(`build/`)와 `/latest.json`의 짧은 캐시(`max-age=60`)를 자동으로 설정합니다.
5. 카피·사전 체험·상점 예시·FAQ는 [src/lib/content/siteContent.ts](./src/lib/content/siteContent.ts) 한 곳에서 관리할 수 있습니다.
