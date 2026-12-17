// Jev API는 브라우저 호출을 막으므로 키를 저장하지 않는 중계 함수를 거친다.
export const ENDPOINT = "https://smwdztojgizvnilzndyn.supabase.co/functions/v1/jev-image";
export const MODEL = "jev-1.16.0";

// [후보 이름(Jev에 전달), 화면 이름, 설명(Jev에 전달)]
export const PRESETS = {
  animal: [
    ["dog", "개", "Domestic dog of any breed"],
    ["cat", "고양이", "Domestic cat of any breed"],
    ["rabbit", "토끼", "Rabbit or hare"],
    ["bird", "새", "Any bird"],
    ["hamster", "햄스터", "Hamster"],
    ["other", "그 밖의 동물", "Any animal not covered by the other options"],
  ],
  "chihuahua-muffin": [["chihuahua", "치와와", "A chihuahua, a real live dog"], ["muffin", "머핀", "A muffin, baked food"]],
  "poodle-chicken": [["poodle", "푸들", "A poodle or similar curly-haired dog"], ["chicken", "치킨", "Fried chicken, cooked food"]],
  "shiba-bread": [["shiba", "시바견", "A Shiba Inu, a real live dog"], ["bread", "식빵", "Bread, baked food"]],
};

export function buildRequest(preset, options, image) {
  const fits = preset === "animal"
    ? "Is there an animal in `photo`?"
    : "Does at least one of the listed options describe `photo`? Options: " +
      JSON.stringify(options.map(([name, , description]) => ({ name, description })));
  return {
    model: MODEL,
    state: { photo: "upload-photo-1" },
    assets: { "upload-photo-1": { type: "image", format: "jpg", data_base64: image } },
    questions: {
      fits: { type: "noul", instructions: fits },
      pick: {
        type: "choice",
        instructions: "Which option best describes the main subject of `photo`?",
        criteria: Object.fromEntries(options.map(([name, , description]) => [name, description])),
      },
    },
  };
}

function reason(status, detail) {
  if (status === 401 || status === 403) return "Jev API 키가 맞지 않습니다. TypeSafe 콘솔에서 만든 키인지 확인해 주세요.";
  if (status === 402) return "Jev 계정의 잔액이나 사용 한도가 부족합니다.";
  if (status === 429) return "요청이 몰려 있습니다. 잠시 뒤 다시 시도해 주세요.";
  return `Jev가 요청을 처리하지 못했습니다. (${status}${detail ? `: ${detail}` : ""})`;
}

export async function judge(key, body, fetcher = fetch) {
  if (!/^[\x21-\x7e]{10,300}$/.test(key)) throw new Error("Jev API 키 형식이 아닙니다. 빠진 글자나 공백이 없는지 확인해 주세요.");
  const started = performance.now();
  let res;
  try {
    res = await fetcher(ENDPOINT, {
      method: "POST",
      headers: { "x-jev-key": key, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("판정 서버에 연결하지 못했습니다. 인터넷 연결이나 광고 차단 설정을 확인해 주세요.");
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    if (data?.relay) throw new Error(data.relay);
    const detail = data?.detail ?? data?.error?.message ?? data?.error ?? "";
    throw new Error(reason(res.status, (typeof detail === "string" ? detail : JSON.stringify(detail)).slice(0, 200)));
  }
  const { fits, pick } = data?.answers ?? {};
  if (fits?.type === "refusal" || pick?.type === "refusal") throw new Error("Jev가 이 사진의 판정을 거절했습니다.");
  if (typeof fits?.noul !== "number" || !pick?.probabilities) throw new Error("Jev의 응답에 확률이 없습니다. 다시 시도해 주세요.");
  return {
    model: data.model,
    fits: fits.noul,
    confidence: pick.confidence ?? null,
    results: Object.keys(body.questions.pick.criteria).map((id) => ({ id, p: pick.probabilities[id] ?? 0 })),
    tokens: data.usage?.input_tokens ?? null,
    ms: performance.now() - started,
  };
}
