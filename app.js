const $ = (id) => document.getElementById(id);
const PRESETS = {
  animal: [["dog", "개"], ["cat", "고양이"], ["rabbit", "토끼"], ["bird", "새"], ["hamster", "햄스터"], ["other", "그 밖의 동물"]],
  "chihuahua-muffin": [["chihuahua", "치와와"], ["muffin", "머핀"]],
  "poodle-chicken": [["poodle", "푸들"], ["chicken", "치킨"]],
  "shiba-bread": [["shiba", "시바견"], ["bread", "식빵"]],
};
let mode = "animal";
let image = null;
let turn = 0; // 사진이나 후보가 바뀌면 이전 응답을 버린다.

function rows() {
  return [...document.querySelectorAll(".row")].map((r) => {
    const [name, desc] = r.querySelectorAll("input");
    return { name: name.value.trim(), desc: desc.value.trim() };
  });
}
function labels() {
  if (mode === "custom") return rows().filter((r) => r.name).map((r) => [r.name, r.name]);
  return PRESETS[mode === "pair" ? $("pair").value : mode];
}
function say(text, error = false) {
  $("status").textContent = text;
  $("status").classList.toggle("error", error);
}
function draw(results, unsure = false) {
  const p = new Map((results ?? []).map((r) => [r.id, r.p]));
  const top = results ? Math.max(...p.values()) : null;
  $("words").classList.toggle("unsure", unsure);
  $("words").replaceChildren(...labels().map(([id, name]) => {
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
  $("run").disabled = !image || !window.JEV_ENDPOINT;
  if (!window.JEV_ENDPOINT) say("아직 판정 서버가 연결되지 않았습니다.");
  else say(image ? "" : "먼저 사진을 골라 주세요.");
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
    const res = await fetch(window.JEV_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode, pair: $("pair").value, options: mode === "custom" ? rows() : undefined, image }),
    });
    const data = await res.json();
    if (mine !== turn) return;
    if (!res.ok) return say(data.error ?? "판정하지 못했습니다.", true);
    const unsure = data.fits < 0.5;
    draw(data.results, unsure);
    const best = data.results.reduce((a, b) => (b.p > a.p ? b : a));
    const name = labels().find(([id]) => id === best.id)[1];
    say(unsure ? `후보에 맞는 것이 없어 보입니다. 굳이 고르면 ${name}입니다.` : `Jev의 선택: ${name}`);
    const tokens = data.inputTokens == null ? "" : `, 입력 ${data.inputTokens.toLocaleString()}토큰`;
    $("meta").textContent = `${data.model}, ${(data.ms / 1000).toFixed(2)}초${tokens}. 사진이 후보에 맞을 확률 ${(data.fits * 100).toFixed(1)}%, 선택 확신도 ${data.confidence.toFixed(2)}.`;
  } catch {
    if (mine === turn) say("판정 서버에 연결하지 못했습니다. 잠시 뒤 다시 시도해 주세요.", true);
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
  $("pairBox").hidden = mode !== "pair";
  $("customBox").hidden = mode !== "custom";
  reset();
}));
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

addRow("책 표지", "책의 앞표지를 찍거나 스캔한 이미지");
addRow("영화 포스터", "영화 홍보용 포스터");
addRow("화면 캡처", "컴퓨터나 휴대폰 화면을 캡처한 이미지");
reset();
