# Jev 이미지 시험장

사진을 올리면 [Jev 1.16](https://docs.typesafe.ai/images)이 후보 중 하나를 고르고 확률을 보여주는 테스트 사이트입니다.

- 화면: GitHub Pages (`index.html`, `style.css`, `app.js`)
- 판정 서버: Supabase Edge Function (`supabase/functions/jev-image`). API 키를 보관하고 Jev를 대신 호출합니다.
- 횟수 제한: IP마다 시간당 20회, 전체 하루 300회. 숫자는 `index.ts`에서 바꿉니다.

## 배포

1. `supabase/migrations`의 SQL을 적용합니다.
2. Edge Function 시크릿에 `TYPESAFE_API_KEY`를 넣습니다.
3. `supabase functions deploy jev-image --no-verify-jwt`
4. `config.js`의 `JEV_ENDPOINT`에 함수 주소를 적습니다.
5. GitHub 레포 Settings > Pages에서 `main` 브랜치의 `/ (root)`를 선택합니다.

기본으로 `blog.metaphr.dev`와 `ksthink.github.io`에서 온 요청만 받습니다. 다른 주소에서 열려면 시크릿 `JEV_IMAGE_ORIGINS`에 허용할 출처를 쉼표로 적습니다.

## 테스트

`node --experimental-strip-types --test test/handler.test.mjs`
