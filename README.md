# Jev 이미지 시험장

사진을 올리면 [Jev 1.16](https://docs.typesafe.ai/images)이 후보 중 하나를 고르고 확률을 보여주는 테스트 사이트입니다. 서버 없이 GitHub Pages만으로 동작합니다.

- 방문자가 자신의 [OpenRouter API 키](https://openrouter.ai/settings/keys)를 화면에 입력합니다. 키는 저장하지 않으며 새로고침하면 사라집니다.
- TypeSafe 공식 API는 브라우저 호출을 막고 있어 OpenRouter Decisions API를 거칩니다. 그래서 TypeSafe 콘솔에서 만든 키로는 동작하지 않습니다.
- 분류 후보와 모델은 `jev.js`에서 바꿉니다.

테스트: `node --test test/jev.test.mjs`

CSS나 JS를 고치면 `index.html`과 `app.js`에 적힌 `?v=` 숫자를 올려야 방문자에게 바로 반영됩니다.
