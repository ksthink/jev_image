# Jev 이미지 시험장

사진을 올리면 [Jev 1.16](https://docs.typesafe.ai/images)이 후보 중 하나를 고르고 확률을 보여주는 테스트 사이트입니다.

- 화면: GitHub Pages. 분류 후보와 모델은 `jev.js`에서 바꿉니다.
- 꽃 탭: 꽃, 잎, 전체 사진을 받아 1차 꽃 이름과 2차 건강 상태를 한 번에 묻고, 이상이 의심될 때만 3차로 원인을 묻습니다. 질문과 후보는 `jev.js`의 `PRESETS.flower`, `HEALTH`, `CAUSES`에 있습니다.
- API 키: 방문자가 [TypeSafe 콘솔](https://console.typesafe.ai/keys)에서 만든 키를 화면에 입력합니다. 어디에도 저장하지 않습니다.
- 중계: Jev API가 브라우저 호출을 막고 있어 Supabase Edge Function(`supabase/functions/jev-image`)이 요청을 전달합니다. 횟수 제한은 IP당 시간당 100회, 전체 하루 2,000회입니다.

중계 함수 배포: `supabase functions deploy jev-image --no-verify-jwt`

테스트: `node --experimental-strip-types --test test/jev.test.mjs`

CSS나 JS를 고치면 `index.html`과 `app.js`에 적힌 `?v=` 숫자를 올려야 방문자에게 바로 반영됩니다.
