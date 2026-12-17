// Jev API는 브라우저 호출을 막으므로 키를 저장하지 않는 중계 함수를 거친다.
export const ENDPOINT = "https://smwdztojgizvnilzndyn.supabase.co/functions/v1/jev-image";
export const MODEL = "jev-1.16.0";

// [후보 이름(Jev에 전달), 화면 이름, 설명(Jev에 전달)]
export const PRESETS = {
  flower: [
    ["cherry blossom", "벚꽃", "Pink or white petals notched at the tip, long flower stalks in clusters"],
    ["plum blossom (maehwa)", "매화", "Round petals without a notch, flowers sit directly on the branch with almost no stalk"],
    ["apricot blossom", "살구꽃", "Pale pink, very short stalk, sepals bent backward"],
    ["peach blossom", "복숭아꽃", "Deep pink, pointed petals, narrow leaves"],
    ["magnolia", "목련", "Large thick white or purple petals on a bare tree branch"],
    ["forsythia", "개나리", "Bright yellow four-lobed flowers along arching branches"],
    ["cornelian cherry (sansuyu)", "산수유", "Tiny yellow flowers in round umbrella-like clusters on bare branches"],
    ["Korean rhododendron (jindallae)", "진달래", "Thin pink-purple petals, blooms before the leaves appear"],
    ["azalea (cheoljjuk, yeongsanhong)", "철쭉·영산홍", "Pink, red or white funnel flowers blooming together with leaves, dark speckles inside"],
    ["camellia", "동백꽃", "Red or pink thick petals, dense yellow stamens, glossy leaves"],
    ["rose", "장미", "Layered spiral petals, thorny stem"],
    ["tulip", "튤립", "Single cup-shaped flower on an upright stem"],
    ["daffodil", "수선화", "Trumpet-shaped center surrounded by six petals"],
    ["hyacinth", "히아신스", "Dense spike of small star-shaped flowers"],
    ["grape hyacinth", "무스카리", "Small blue-purple bead-like flowers in a cone"],
    ["lily", "백합", "Large trumpet with six petals and long stamens"],
    ["daylily", "원추리", "Orange or yellow lily-like flowers, long grassy leaves"],
    ["iris", "붓꽃", "Upright and drooping purple petals, sword-like leaves"],
    ["peony", "작약·모란", "Very large flower with many ruffled petals"],
    ["hydrangea", "수국", "Large round cluster of many four-petaled florets"],
    ["lilac", "라일락", "Cone-shaped clusters of small purple or white flowers on a shrub"],
    ["wisteria", "등나무꽃", "Long hanging purple clusters"],
    ["acacia (black locust)", "아까시꽃", "Hanging white pea-like flower clusters on a tree"],
    ["fringe tree (ipap)", "이팝나무꽃", "Tree covered with thin thread-like white petals"],
    ["bridal wreath spirea", "조팝나무꽃", "Tiny white flowers densely lining thin branches"],
    ["crape myrtle", "배롱나무꽃", "Crinkled pink petals in clusters on a smooth-barked tree"],
    ["rose of Sharon", "무궁화", "Pink, white or lilac flower with a red center and a prominent stamen column"],
    ["hibiscus", "히비스커스", "Large tropical flower with a long protruding stamen column"],
    ["sunflower", "해바라기", "Yellow petals around a large dark center disk"],
    ["cosmos", "코스모스", "Eight broad petals with toothed tips, feathery leaves"],
    ["chrysanthemum", "국화", "Many dense narrow petals forming a full head"],
    ["white wild chrysanthemum (gujeolcho)", "구절초", "White or pale pink daisy-like wildflower with a yellow center, blooms in autumn"],
    ["aster", "쑥부쟁이·아스타", "Purple narrow petals with a yellow center"],
    ["daisy", "데이지·마거리트", "White petals with a yellow center, garden flower"],
    ["fleabane", "개망초", "Tiny white flowers with very many thread-like petals and a yellow center"],
    ["gerbera", "거베라", "Large single daisy-like flower in vivid colors on a leafless stem"],
    ["dandelion", "민들레", "Low yellow flower head or white fluffy seed ball"],
    ["marigold", "메리골드", "Ruffled orange or yellow pompom-like flower"],
    ["zinnia", "백일홍", "Stiff layered colorful petals with small yellow florets in the center"],
    ["dahlia", "달리아", "Large symmetrical head of many neatly layered petals"],
    ["carnation", "카네이션", "Ruffled petals with serrated edges"],
    ["baby's breath", "안개꽃", "Cloud of tiny white flowers on thin branching stems"],
    ["pansy", "팬지·비올라", "Flat face-like flower with dark blotches"],
    ["poppy", "양귀비", "Thin crepe-like red or orange petals, single bowl-shaped flower"],
    ["canola", "유채꽃", "Small four-petaled yellow flowers in clusters, often in a field"],
    ["buckwheat", "메밀꽃", "Tiny white flowers in clusters over a field"],
    ["lavender", "라벤더", "Slender purple flower spikes"],
    ["moss phlox", "꽃잔디", "Low carpet of small five-petaled pink flowers"],
    ["morning glory", "나팔꽃", "Funnel-shaped blue, purple or pink flower on a vine"],
    ["lotus", "연꽃", "Large pink or white flower raised above the water, round leaves"],
    ["water lily", "수련", "Flower floating on the water, leaf with a notch"],
    ["balsam", "봉선화", "Pink or red flowers hanging at the leaf joints along an upright stem"],
    ["cockscomb", "맨드라미", "Velvety red flower shaped like a rooster's comb"],
    ["red spider lily", "꽃무릇", "Red curled petals with very long stamens, no leaves"],
    ["bellflower", "도라지꽃", "Purple or white five-pointed star-shaped bell"],
    ["trumpet vine", "능소화", "Orange trumpet-shaped flowers on a climbing vine"],
    ["geranium", "제라늄", "Round clusters of small flowers, rounded leaves"],
    ["moth orchid", "호접란", "Broad moth-shaped petals on an arching stem"],
    ["anthurium", "안스리움", "Glossy heart-shaped red bract with a spike"],
    ["poinsettia", "포인세티아", "Red leaf-like bracts around tiny yellow flowers"],
    ["other flower", "그 밖의 꽃", "A flower not covered by any other option"],
  ],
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

// 2차: 건강 상태
export const HEALTH = [
  ["healthy", "건강해 보임", "Leaves, stems and flowers look normal with no visible damage"],
  ["problem", "이상 증상 있음", "Visible spots, powder, mold, discoloration, pests, holes, wilting or distortion that suggests disease, pests or poor growing conditions"],
  ["aging", "자연스럽게 시드는 중", "Only the flower is fading naturally at the end of its bloom, the rest looks normal"],
  ["unclear", "사진으로는 판단 불가", "The photos are too blurry, too distant or do not show enough of the plant to judge its health"],
];

// 3차: 의심되는 원인. 네 번째 값은 사용자가 직접 확인할 점이다.
export const CAUSES = [
  ["powdery mildew", "흰가루병", "White flour-like coating on leaves, stems or buds", "흰 가루가 손가락으로 문지르면 묻어나는지 보세요."],
  ["black spot or leaf spot", "검은무늬병·점무늬병", "Distinct round black or brown spots on leaves, often with yellow around them", "반점 주변이 노랗게 변하고 아래쪽 잎부터 떨어지는지 보세요."],
  ["rust", "녹병", "Orange or rusty brown raised powdery pustules, mostly on leaf undersides", "잎 뒷면에 주황색 가루 돌기가 있는지 보세요."],
  ["gray mold (botrytis)", "잿빛곰팡이병", "Gray fuzzy mold or water-soaked brown rot on petals, buds or leaves", "꽃잎이나 봉오리에 회색 솜털 같은 곰팡이가 있는지 보세요."],
  ["downy mildew", "노균병", "Angular yellow patches on the upper leaf with grayish fuzz underneath", "잎 앞면의 노란 얼룩 뒤쪽에 회색 곰팡이가 있는지 보세요."],
  ["virus", "바이러스병", "Mottled light and dark mosaic pattern, streaked petals or distorted leaves", "새잎에도 얼룩무늬나 뒤틀림이 이어지는지 보세요."],
  ["overwatering or root rot", "과습·뿌리썩음", "Wilting with soft yellow lower leaves, dark mushy stem base or wet soil", "흙이 젖어 있는데도 처지는지, 줄기 밑동이 무른지 보세요."],
  ["underwatering", "물 부족", "Drooping with dry crisp brown leaf edges or dry soil", "흙 속 2~3cm까지 말라 있는지 손가락으로 확인하세요."],
  ["nutrient deficiency", "영양 부족", "Even paling or yellowing between green veins without spots or mold", "잎맥은 초록인데 사이만 노란지 보세요."],
  ["sun or heat scorch", "햇볕·열 피해", "Bleached or brown dry patches on the parts most exposed to sun", "햇볕을 직접 받는 쪽만 탔는지 보세요."],
  ["aphids or scale insects", "진딧물·깍지벌레", "Clusters of small insects or bumps on shoots, buds or stems, sticky residue", "새순과 봉오리, 잎 뒷면에 작은 벌레나 끈적임이 있는지 보세요."],
  ["spider mites", "응애", "Fine pale dots all over the leaf, sometimes thin webbing", "잎 뒷면에 거미줄이나 움직이는 작은 점이 있는지 보세요."],
  ["chewing insects", "벌레가 갉아먹음", "Holes or ragged bitten edges in leaves or petals", "잎 뒷면과 흙 표면에 애벌레나 달팽이가 있는지 보세요."],
  ["unclear", "원인 판단 불가", "The photos do not show clear evidence for any other option", "증상이 있는 부분을 가까이서 밝게 다시 찍어 보세요."],
];

const criteria = (options) => Object.fromEntries(options.map(([name, , description]) => [name, description]));
const asset = (image) => ({ type: "image", format: "jpg", data_base64: image });

export function buildRequest(preset, options, image) {
  const fits = preset === "animal"
    ? "Is there an animal in `photo`?"
    : "Does at least one of the listed options describe `photo`? Options: " +
      JSON.stringify(options.map(([name, , description]) => ({ name, description })));
  return {
    model: MODEL,
    state: { photo: "upload-photo-1" },
    assets: { "upload-photo-1": asset(image) },
    questions: {
      fits: { type: "noul", instructions: fits },
      pick: { type: "choice", instructions: "Which option best describes the main subject of `photo`?", criteria: criteria(options) },
    },
  };
}

// photos: { flower, leaf, whole } 중 있는 것만. 세 장은 모든 단계에 똑같이 쓴다.
function plantState(photos) {
  const state = {};
  const assets = {};
  for (const part of ["flower", "leaf", "whole"]) {
    if (!photos[part]) continue;
    const ref = `upload-plant-${part}-1`;
    state[`${part}_photo`] = ref;
    assets[ref] = asset(photos[part]);
  }
  return { state, assets };
}
export function buildPlantRequest(photos) {
  return {
    model: MODEL,
    ...plantState(photos),
    questions: {
      fits: { type: "noul", instructions: "Is there a real flower or flowering plant in `flower_photo`?" },
      pick: { type: "choice", instructions: "The photos show one plant. Which flower is it?", criteria: criteria(PRESETS.flower) },
      health: { type: "choice", instructions: "The photos show one plant. What is its visible health condition?", criteria: criteria(HEALTH) },
    },
  };
}
export function buildCauseRequest(photos, flower) {
  const { state, assets } = plantState(photos);
  if (flower) state.flower_name = flower;
  return {
    model: MODEL,
    state,
    assets,
    questions: {
      cause: {
        type: "choice",
        instructions: "The photos show one plant with a visible problem. Which cause best matches the visible symptoms?",
        criteria: criteria(CAUSES),
      },
    },
  };
}

// 확률이 높은 순서로 [{ id, name, p, tip }]
export function rank(answer, options) {
  return options
    .map(([id, name, , tip]) => ({ id, name, tip, p: answer.probabilities[id] ?? 0 }))
    .sort((a, b) => b.p - a.p);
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
  const answers = data?.answers ?? {};
  for (const [id, question] of Object.entries(body.questions)) {
    const a = answers[id];
    if (a?.type === "refusal") throw new Error("Jev가 이 사진의 판정을 거절했습니다.");
    if (question.type === "noul" ? typeof a?.noul !== "number" : !a?.probabilities) {
      throw new Error("Jev의 응답에 확률이 없습니다. 다시 시도해 주세요.");
    }
  }
  return { model: data.model, answers, tokens: data.usage?.input_tokens ?? null, ms: performance.now() - started };
}
