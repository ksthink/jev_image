import { PRESETS, PLANTS, buildRequest, buildPlantRequest, buildCauseRequest, judge, rank } from "./jev.js?v=7";

const $ = (id) => document.getElementById(id);
const slots = [...document.querySelectorAll(".drop")];
const photos = {}; // main, detail, whole. 식물이 아닌 탭은 main 자리의 사진 한 장만 쓴다.
let mode = "flower";
let turn = 0; // 사진이나 후보가 바뀌면 이전 응답을 버린다.

function rows() {
  return [...document.querySelectorAll(".row")].map((r) => {
    const [name, desc] = r.querySelectorAll("input");
    return { name: name.value.trim(), desc: desc.value.trim() };
  });
}
const preset = () => (mode === "pair" ? $("pair").value : mode);
function labels() {
  if (mode === "custom") return rows().filter((r) => r.name).map((r) => [r.name, r.name, r.desc || r.name]);
  return PRESETS[preset()];
}
function say(text, error = false) {
  $("status").textContent = text;
  $("status").classList.toggle("error", error);
}
// items: [{ name, p }]. p가 없으면 이름만 보여준다.
function fill(ul, items, unsure = false) {
  const top = Math.max(...items.map((i) => i.p ?? 0));
  ul.classList.toggle("unsure", unsure);
  ul.replaceChildren(...items.map(({ name, p }) => {
    const li = document.createElement("li");
    const word = document.createElement("span");
    const num = document.createElement("span");
    word.textContent = name;
    if (p != null) {
      li.className = p === top ? "hit" : "";
      num.textContent = `${(p * 100).toFixed(1)}%`;
      requestAnimationFrame(() => requestAnimationFrame(() => li.style.setProperty("--p", p)));
    }
    li.append(word, num);
    return li;
  }));
}
function stage(title, items, note, unsure) {
  const h2 = document.createElement("h2");
  const ul = document.createElement("ul");
  h2.textContent = title;
  ul.className = "words";
  fill(ul, items, unsure);
  $("stages").append(h2, ul);
  if (note) $("stages").append(Object.assign(document.createElement("p"), { textContent: note }));
}
function reset() {
  turn++;
  const plant = PLANTS[mode];
  $("words").hidden = !!plant;
  $("stages").hidden = !plant;
  $("stages").replaceChildren();
  if (!plant) fill($("words"), labels().map(([, name]) => ({ name })));
  $("meta").textContent = "";
  $("run").textContent = "판정하기";
  const key = $("key").value.trim();
  $("run").disabled = !photos.main || !key;
  const missing = plant ? ["detail", "whole"].filter((id) => !photos[id]).map((id) => plant.parts[id][1]) : [];
  say(!key ? "Jev API 키를 넣어 주세요."
    : !photos.main ? (plant ? `${plant.parts.main[1]} 사진을 먼저 넣어 주세요.` : "사진을 골라 주세요.")
    : missing.length ? `${missing.join(", ")} 사진까지 넣으면 건강 상태를 더 잘 볼 수 있습니다.` : "");
}
function addRow(name = "", desc = "") {
  const row = document.createElement("div");
  row.className = "row";
  const a = Object.assign(document.createElement("input"), { value: name, placeholder: "이름", maxLength: 30 });
  const b = Object.assign(document.createElement("input"), { value: desc, placeholder: "설명(선택)", maxLength: 120 });
  a.setAttribute("aria-label", "후보 이름");
  b.setAttribute("aria-label", "후보 설명");
  const x = Object.assign(document.createElement("button"), { type: "button", textContent: "×" });
  x.setAttribute("aria-label", "후보 삭제");
  x.onclick = () => { row.remove(); syncRows(); reset(); };
  row.append(a, b, x);
  $("rows").append(row);
  syncRows();
}
function syncRows() {
  const all = document.querySelectorAll(".row");
  all.forEach((r) => (r.querySelector("button").disabled = all.length <= 2));
  $("addRow").disabled = all.length >= 8;
}

// Jev는 각 변 280~1,568px JPEG/PNG만 받고 EXIF 회전을 무시하므로 여기서 모두 맞춘다.
const MAX_URL = 650_000; // 세 장을 합쳐도 중계 함수의 한도(2.1MB)를 넘지 않게 한다.
async function prepare(file) {
  const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
  const long = Math.max(bmp.width, bmp.height);
  const scale = Math.min(Math.max(long, 560), 1024) / long;
  const w = Math.max(1, Math.round(bmp.width * scale));
  const h = Math.max(1, Math.round(bmp.height * scale));
  const c = document.createElement("canvas");
  c.width = Math.max(w, 280);
  c.height = Math.max(h, 280);
  const g = c.getContext("2d");
  g.fillStyle = "#fff";
  g.fillRect(0, 0, c.width, c.height);
  g.drawImage(bmp, (c.width - w) / 2, (c.height - h) / 2, w, h);
  bmp.close();
  let url;
  for (const q of [0.88, 0.78, 0.65, 0.5, 0.35, 0.2]) {
    url = c.toDataURL("image/jpeg", q);
    if (url.length <= MAX_URL) break;
  }
  return url;
}
const picks = {};
async function pick(slot, file) {
  if (!file) return;
  const id = slot.dataset.slot;
  const mine = (picks[id] = (picks[id] ?? 0) + 1);
  try {
    const url = await prepare(file);
    if (mine !== picks[id]) return;
    photos[id] = url.split(",")[1];
    const img = slot.querySelector("img");
    img.src = url;
    img.hidden = false;
    slot.querySelector(":scope > span").hidden = true;
    slot.classList.add("filled");
    reset();
  } catch {
    if (mine === picks[id]) say("이 파일은 열 수 없습니다. JPG나 PNG 사진을 골라 주세요.", true);
  }
}
// 붙여넣거나 칸 밖에 놓은 사진은 비어 있는 첫 칸에 넣는다.
function freeSlot() {
  if (!PLANTS[mode]) return slots[0];
  return slots.find((s) => !photos[s.dataset.slot]) ?? slots[0];
}

const seconds = (ms) => `${(ms / 1000).toFixed(2)}초`;
const tokens = (n) => (n == null ? "" : `, 입력 ${n.toLocaleString()}토큰`);

async function runPlant(key, current) {
  const kind = mode;
  const plant = PLANTS[kind];
  const sent = { ...photos };
  const first = await judge(key, buildPlantRequest(kind, sent));
  if (!current()) return;
  const { fits, pick: species, health } = first.answers;
  const names = rank(species, plant.options);
  const meta = (calls, ms, n) => ($("meta").textContent = `${first.model}, Jev 호출 ${calls}번, ${seconds(ms)}${tokens(n)}.`);
  meta(1, first.ms, first.tokens);
  if (fits.noul < 0.5) {
    stage(`1차 ${plant.noun} 이름`, names.slice(0, 3), "", true);
    return say(`${plant.noun} 사진이 아닌 것 같아 여기서 멈췄습니다. ${plant.parts.main[1]} 칸의 사진을 바꿔 보세요.${kind === "flower" ? " 잎만 있는 식물은 관엽식물 탭에서 판정하세요." : ""}`);
  }
  stage(`1차 ${plant.noun} 이름`, names.slice(0, 3));
  const states = rank(health, plant.health);
  stage("2차 건강 상태", states);
  const problem = states.find((s) => s.id === "problem").p;
  if (states[0].id !== "problem" && problem < 0.35) {
    return say(states[0].id === "unclear"
      ? "사진만으로는 건강 상태를 알기 어렵습니다. 잎을 가까이서 밝게 찍어 보세요."
      : `${names[0].name}, ${states[0].name}`);
  }
  say("이상 증상이 의심되어 원인을 찾는 중입니다.");
  // 이름이 불확실하면 원인 판정에 넘기지 않는다.
  const known = names[0].p >= 0.6 && names[0].id !== plant.options.at(-1)[0] ? names[0].id : null;
  const second = await judge(key, buildCauseRequest(kind, sent, known));
  if (!current()) return;
  const causes = rank(second.answers.cause, plant.causes);
  stage("3차 의심되는 원인", causes.slice(0, 3), causes[0].tip);
  const note = document.createElement("p");
  note.className = "note";
  note.textContent = "사진만 보고 한 추정이며 진단이 아닙니다. 이 결과만으로 농약을 고르지 마세요. 증상이 번지면 농업기술센터나 화원에 물어보세요.";
  $("stages").append(note);
  say(causes[0].id === "unclear" ? `${names[0].name}, 이상은 있어 보이지만 원인은 알기 어렵습니다.` : `${names[0].name}, ${causes[0].name} 의심`);
  meta(2, first.ms + second.ms, first.tokens == null || second.tokens == null ? null : first.tokens + second.tokens);
}
async function runSingle(key, current) {
  const options = labels();
  const data = await judge(key, buildRequest(preset(), options, photos.main));
  if (!current()) return;
  const { fits, pick: answer } = data.answers;
  const unsure = fits.noul < 0.5;
  const best = rank(answer, options)[0].name;
  fill($("words"), options.map(([id, name]) => ({ name, p: answer.probabilities[id] ?? 0 })), unsure);
  say(unsure ? `후보에 맞는 것이 없어 보입니다. 굳이 고르면 ${best}입니다.` : `Jev의 선택: ${best}`);
  $("meta").textContent = `${data.model}, ${seconds(data.ms)}${tokens(data.tokens)}. 사진이 후보에 맞을 확률 ${(fits.noul * 100).toFixed(1)}%.`;
}
async function run() {
  if (mode === "custom") {
    const names = rows().map((r) => r.name);
    if (names.some((n) => !n)) return say("이름이 빈 후보를 채우거나 지워 주세요.", true);
    if (new Set(names).size !== names.length) return say("이름이 같은 후보가 있습니다.", true);
  }
  reset();
  const mine = turn;
  const current = () => mine === turn;
  $("run").disabled = true;
  $("run").textContent = "판정 중";
  say("");
  try {
    await (PLANTS[mode] ? runPlant : runSingle)($("key").value.trim(), current);
  } catch (e) {
    if (current()) say(e.message, true);
  } finally {
    if (current()) {
      $("run").disabled = false;
      $("run").textContent = "다시 판정하기";
    }
  }
}

function setMode(next) {
  mode = next;
  const plant = PLANTS[mode];
  document.querySelectorAll(".modes button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === mode));
  $("plantBox").hidden = !plant;
  $("more").hidden = !plant;
  for (const slot of slots) {
    const [, title, hint] = plant ? plant.parts[slot.dataset.slot] : ["", "사진 고르기", "끌어다 놓거나 붙여넣어도 됩니다"];
    slot.querySelector("strong").textContent = title;
    slot.querySelector(".hint").textContent = hint;
  }
  if (plant) {
    const names = plant.options.slice(0, -1).map(([, name]) => name);
    const parts = Object.values(plant.parts).map(([, title]) => title).join(", ");
    $("plantIntro").textContent = `같은 식물의 사진 세 장(${parts})을 올리면 이름과 건강 상태를 봅니다. 이상이 있으면 의심되는 원인까지 찾습니다.`;
    $("plantSummary").textContent = `구분할 수 있는 ${plant.noun} ${names.length}종 보기`;
    $("plantNames").textContent = names.join(", ");
  }
  $("pairBox").hidden = mode !== "pair";
  $("customBox").hidden = mode !== "custom";
  reset();
}
document.querySelectorAll(".modes button").forEach((b) => (b.onclick = () => setMode(b.dataset.mode)));
$("key").oninput = reset;
$("keyBox").onsubmit = (e) => e.preventDefault();
$("pair").onchange = reset;
$("customBox").oninput = reset;
$("customBox").onsubmit = (e) => e.preventDefault();
$("addRow").onclick = () => { addRow(); reset(); };
$("run").onclick = run;
slots.forEach((s) => {
  s.querySelector("input").onchange = (e) => { pick(s, e.target.files[0]); e.target.value = ""; };
});
const target = (e) => e.target.closest?.(".drop") ?? freeSlot();
const clearOver = () => slots.forEach((s) => s.classList.remove("over"));
addEventListener("paste", (e) => { const f = e.clipboardData?.files?.[0]; if (f) { e.preventDefault(); pick(freeSlot(), f); } });
addEventListener("dragover", (e) => { e.preventDefault(); clearOver(); target(e).classList.add("over"); });
addEventListener("dragleave", (e) => { if (!e.relatedTarget) clearOver(); });
addEventListener("drop", (e) => { e.preventDefault(); clearOver(); pick(target(e), e.dataTransfer.files[0]); });

addRow("책 표지", "책의 앞표지를 찍거나 스캔한 이미지");
addRow("영화 포스터", "영화 홍보용 포스터");
addRow("화면 캡처", "컴퓨터나 휴대폰 화면을 캡처한 이미지");
setMode("flower");
