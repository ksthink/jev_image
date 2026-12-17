import { PRESETS, buildRequest, judge } from "./jev.js?v=4";

const $ = (id) => document.getElementById(id);
let mode = "flower";
let image = null;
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
function draw(results, unsure = false) {
  const p = new Map((results ?? []).map((r) => [r.id, r.p]));
  const top = results ? Math.max(...p.values()) : null;
  $("words").classList.toggle("unsure", unsure);
  let shown = labels();
  if (mode === "flower") { // 후보가 많으므로 결과가 나온 뒤 확률이 높은 5개만 보여준다.
    shown = results ? [...shown].sort((a, b) => p.get(b[0]) - p.get(a[0])).slice(0, 5) : [];
  }
  $("words").replaceChildren(...shown.map(([id, name]) => {
    const li = document.createElement("li");
    const word = document.createElement("span");
    const num = document.createElement("span");
    word.textContent = name;
    if (results) {
      li.className = p.get(id) === top ? "hit" : "";
      num.textContent = `${(p.get(id) * 100).toFixed(1)}%`;
      requestAnimationFrame(() => requestAnimationFrame(() => li.style.setProperty("--p", p.get(id))));
    }
    li.append(word, num);
    return li;
  }));
}
function reset() {
  turn++;
  draw();
  $("meta").textContent = "";
  $("run").textContent = "판정하기";
  const key = $("key").value.trim();
  $("run").disabled = !image || !key;
  say(!key ? "Jev API 키를 넣어 주세요." : !image ? "사진을 골라 주세요." : "");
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
  return c.toDataURL("image/jpeg", 0.88);
}
let picks = 0;
async function pick(file) {
  if (!file) return;
  const mine = ++picks;
  try {
    const url = await prepare(file);
    if (mine !== picks) return;
    image = url.split(",")[1];
    $("preview").src = url;
    $("preview").hidden = false;
    $("dropText").hidden = true;
    $("drop").classList.add("filled");
    reset();
  } catch {
    if (mine === picks) say("이 파일은 열 수 없습니다. JPG나 PNG 사진을 골라 주세요.", true);
  }
}

async function run() {
  if (mode === "custom") {
    const names = rows().map((r) => r.name);
    if (names.some((n) => !n)) return say("이름이 빈 후보를 채우거나 지워 주세요.", true);
    if (new Set(names).size !== names.length) return say("이름이 같은 후보가 있습니다.", true);
  }
  reset();
  const mine = turn;
  $("run").disabled = true;
  $("run").textContent = "판정 중";
  try {
    const data = await judge($("key").value.trim(), buildRequest(preset(), labels(), image));
    if (mine !== turn) return;
    const unsure = data.fits < 0.5;
    draw(data.results, unsure);
    const best = data.results.reduce((a, b) => (b.p > a.p ? b : a));
    const name = labels().find(([id]) => id === best.id)[1];
    say(!unsure ? `Jev의 선택: ${name}`
      : mode === "flower" ? `꽃 사진이 아닌 것 같습니다. 굳이 고르면 ${name}입니다.`
      : `후보에 맞는 것이 없어 보입니다. 굳이 고르면 ${name}입니다.`);
    const parts = [data.model, `${(data.ms / 1000).toFixed(2)}초`];
    if (data.tokens != null) parts.push(`입력 ${data.tokens.toLocaleString()}토큰`);
    const sure = data.confidence == null ? "" : `, 선택 확신도 ${data.confidence.toFixed(2)}`;
    $("meta").textContent = `${parts.join(", ")}. 사진이 후보에 맞을 확률 ${(data.fits * 100).toFixed(1)}%${sure}.`;
  } catch (e) {
    if (mine === turn) say(e.message, true);
  } finally {
    if (mine === turn) {
      $("run").disabled = false;
      $("run").textContent = "다시 판정하기";
    }
  }
}

document.querySelectorAll(".modes button").forEach((b) => (b.onclick = () => {
  mode = b.dataset.mode;
  document.querySelectorAll(".modes button").forEach((x) => x.setAttribute("aria-pressed", x === b));
  $("flowerBox").hidden = mode !== "flower";
  $("pairBox").hidden = mode !== "pair";
  $("customBox").hidden = mode !== "custom";
  reset();
}));
$("key").oninput = reset;
$("keyBox").onsubmit = (e) => e.preventDefault();
$("pair").onchange = reset;
$("customBox").oninput = reset;
$("customBox").onsubmit = (e) => e.preventDefault();
$("addRow").onclick = () => { addRow(); reset(); };
$("file").onchange = (e) => { pick(e.target.files[0]); e.target.value = ""; };
$("run").onclick = run;
addEventListener("paste", (e) => { const f = [...(e.clipboardData?.files ?? [])][0]; if (f) { e.preventDefault(); pick(f); } });
addEventListener("dragover", (e) => { e.preventDefault(); $("drop").classList.add("over"); });
addEventListener("dragleave", (e) => { if (!e.relatedTarget) $("drop").classList.remove("over"); });
addEventListener("drop", (e) => { e.preventDefault(); $("drop").classList.remove("over"); pick(e.dataTransfer.files[0]); });

const flowers = PRESETS.flower.slice(0, -1).map(([, name]) => name);
$("flowerCount").textContent = flowers.length;
$("flowerNames").textContent = flowers.join(", ");
addRow("책 표지", "책의 앞표지를 찍거나 스캔한 이미지");
addRow("영화 포스터", "영화 홍보용 포스터");
addRow("화면 캡처", "컴퓨터나 휴대폰 화면을 캡처한 이미지");
reset();
