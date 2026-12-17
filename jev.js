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
const FLOWER_HEALTH = [
  ["healthy", "건강해 보임", "Leaves, stems and flowers look normal with no visible damage"],
  ["problem", "이상 증상 있음", "Visible spots, powder, mold, discoloration, pests, holes, wilting or distortion that suggests disease, pests or poor growing conditions"],
  ["aging", "자연스럽게 시드는 중", "Only the flower is fading naturally at the end of its bloom, the rest looks normal"],
  ["unclear", "사진으로는 판단 불가", "The photos are too blurry, too distant or do not show enough of the plant to judge its health"],
];

// 3차: 의심되는 원인. 네 번째 값은 사용자가 직접 확인할 점이다.
const FLOWER_CAUSES = [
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

const FOLIAGE = [
  ["monstera deliciosa", "몬스테라", "Broad leathery heart-shaped leaves on long stiff petioles from a thick stem. Mature leaves have deep splits from the edge and small holes near the midrib, but young plants have whole leaves without any split or hole. Includes white, cream or yellow variegated forms"],
  ["monstera adansonii", "몬스테라 아단소니", "Thin narrow pointed leaves with many oval holes fully enclosed inside the leaf, edges not split, slender vine"],
  ["golden pothos (epipremnum aureum)", "스킨답서스", "Small glossy heart-shaped leaves on a thin trailing vine, often with yellow or white marbling, slightly uneven leaf halves"],
  ["satin pothos (scindapsus pictus)", "스킨답서스 픽투스", "Matte velvety heart-shaped leaves with silver spots"],
  ["heartleaf philodendron", "필로덴드론 (하트잎)", "Small thin soft heart-shaped leaves with a long pointed tip on a thin trailing vine, never split"],
  ["philodendron selloum or xanadu", "셀렘·제나두", "Leaves cut into many narrow wavy finger-like lobes along the whole edge, no enclosed holes, all growing from one crown"],
  ["philodendron birkin", "필로덴드론 버킨", "Dark green leaves with fine cream pinstripes"],
  ["pink princess philodendron", "핑크 프린세스", "Dark leaves with bright pink patches"],
  ["syngonium", "싱고니움", "Arrowhead-shaped leaves, green, white or pink"],
  ["alocasia", "알로카시아", "Arrow or shield-shaped leaves with prominent pale veins, upright petioles"],
  ["colocasia (elephant ear)", "토란·콜로카시아", "Very large matte heart-shaped leaves pointing downward"],
  ["caladium", "칼라디움", "Thin papery heart-shaped leaves with red, pink or white patterns"],
  ["anthurium (foliage type)", "안스리움", "Thick glossy or velvety heart-shaped leaves with clear veins"],
  ["peace lily (spathiphyllum)", "스파티필럼", "Glossy lance-shaped leaves with deep veins, white spathes"],
  ["dieffenbachia", "디펜바키아", "Broad oval leaves with creamy white blotches on a thick cane"],
  ["aglaonema", "아글라오네마", "Lance-shaped leaves with silver, pink or red patterning"],
  ["ZZ plant", "금전수", "Upright thick stems with rows of small glossy oval leaflets"],
  ["rubber plant (ficus elastica)", "고무나무", "Thick glossy large oval leaves, dark green, burgundy or variegated"],
  ["fiddle leaf fig", "떡갈고무나무", "Very large violin-shaped leathery leaves"],
  ["ficus benghalensis", "벵갈고무나무", "Oval matte leaves with bright pale veins"],
  ["weeping fig (ficus benjamina)", "벤자민고무나무", "Many small pointed glossy leaves on thin branches"],
  ["ficus triangularis", "삼각잎 고무나무", "Small inverted-triangle leaves"],
  ["snake plant (sansevieria)", "산세베리아·스투키", "Stiff upright sword-like or cylindrical leaves"],
  ["dracaena marginata", "드라세나 마지나타", "Thin spiky arching leaves with red edges on bare canes"],
  ["corn plant (dracaena fragrans)", "행운목", "Wide strap leaves like corn, often with a yellow center stripe, thick cane"],
  ["song of India (dracaena reflexa)", "송오브인디아", "Short whorled leaves with yellow margins"],
  ["lucky bamboo", "개운죽", "Bamboo-like green canes with small strap leaves, often in water"],
  ["spider plant", "접란", "Thin arching grass-like leaves with white stripes and hanging plantlets"],
  ["parlor palm", "테이블야자", "Small slender feathery palm fronds"],
  ["areca palm", "아레카야자", "Tall feathery fronds with many narrow leaflets and yellowish stems"],
  ["kentia palm", "켄차야자", "Broad drooping dark green palm leaflets"],
  ["lady palm (rhapis)", "관음죽", "Fan-shaped leaves split into blunt fingers on thin canes"],
  ["money tree (pachira)", "파키라", "Hand-shaped leaves of five to seven leaflets, often a braided trunk"],
  ["umbrella plant (schefflera)", "홍콩야자", "Umbrella-like whorls of glossy leaflets"],
  ["bird of paradise (strelitzia)", "극락조·여인초", "Very large paddle-shaped banana-like leaves on long stalks"],
  ["calathea orbifolia", "칼라데아 오르비폴리아", "Large round leaves with silver-green bands"],
  ["calathea makoyana or medallion", "칼라데아 마코야나·메달리온", "Rounded leaves with peacock-like dark markings and purple undersides"],
  ["calathea lancifolia", "칼라데아 란시폴리아", "Long wavy leaves with dark oval spots"],
  ["maranta (prayer plant)", "마란타", "Low oval leaves with red veins or dark blotches"],
  ["stromanthe triostar", "스트로만데 트리오스타", "Long leaves with pink, cream and green streaks"],
  ["peperomia", "페페로미아", "Small compact plant with thick fleshy round or striped leaves"],
  ["pilea peperomioides", "필레아 페페", "Round coin-like leaves with the petiole attached at the center"],
  ["begonia maculata or rex", "베고니아", "Asymmetric wing-shaped leaves with spots, spirals or metallic colors"],
  ["fittonia", "피토니아", "Small leaves with a dense net of white, pink or red veins"],
  ["croton", "크로톤", "Leathery leaves mixing yellow, orange, red and green"],
  ["coleus", "콜레우스", "Soft toothed leaves with vivid purple, pink or lime patterns"],
  ["polyscias", "폴리시아스", "Feathery, curly or rounded small leaflets on woody stems"],
  ["norfolk island pine", "아라우카리아", "Small conifer with symmetrical tiers of soft needles"],
  ["olive tree", "올리브나무", "Small narrow gray-green leaves on thin branches"],
  ["eucalyptus", "유칼립투스", "Round or long blue-gray waxy leaves"],
  ["boston fern", "보스턴고사리", "Arching fronds with many small leaflets"],
  ["maidenhair fern", "아디안텀", "Delicate fan-shaped leaflets on thin black stems"],
  ["bird's nest fern", "아스플레니움", "Wide wavy undivided fronds in a rosette"],
  ["staghorn fern", "박쥐란", "Antler-shaped fronds, often mounted on wood"],
  ["hoya", "호야", "Thick waxy oval leaves on vines"],
  ["string of hearts", "러브체인", "Trailing thin vines with tiny heart-shaped marbled leaves"],
  ["english ivy", "아이비", "Lobed star-like leaves on trailing vines"],
  ["tradescantia", "트라데스칸티아·달개비", "Trailing pointed leaves with purple, silver or pink stripes"],
  ["jade plant", "염좌·크라슐라", "Thick fleshy oval leaves on a woody stem"],
  ["aloe", "알로에", "Thick pointed fleshy leaves with toothed edges in a rosette"],
  ["tillandsia", "틸란드시아", "Air plant with gray-green narrow leaves, no soil"],
  ["Korean dendropanax (hwangchil tree)", "황칠나무", "Small evergreen tree with smooth glossy green leaves, each a single leaf and not divided into leaflets. Young plants have leaves with three to five shallow or deep lobes, older ones have plain oval leaves, often both on one plant, with three main veins from the base"],
  ["fatsia japonica", "팔손이", "Very large glossy hand-shaped single leaves with seven to nine deep pointed lobes"],
  ["china doll (radermachera sinica)", "녹보수", "Small tree with many small dark glossy pointed leaflets with wavy edges on divided leaves"],
  ["heteropanax fragrans (happy tree)", "해피트리", "Small tree with divided leaves of smooth oval light green leaflets, larger and flatter than china doll"],
  ["clusia", "크루시아", "Very thick stiff paddle-shaped opposite leaves with no visible side veins"],
  ["philodendron congo", "콩고", "Compact rosette of large plain oval glossy leaves, green or reddish"],
  ["coffee plant", "커피나무", "Opposite glossy wavy-edged oval leaves with deep veins on a thin upright stem"],
  ["sophora prostrata (maori)", "마오리 소포라", "Zigzag wiry branches with very tiny round leaflets"],
  ["muehlenbeckia", "트리안", "Mass of thin dark wiry stems with tiny round leaves"],
  ["creeping fig (ficus pumila)", "푸미라", "Trailing thin stems with small crinkled oval leaves, often white-edged"],
  ["golden monterey cypress", "율마", "Cone-shaped lime-yellow conifer with soft scale-like foliage"],
  ["nandina", "남천", "Upright canes with fine divided pointed leaflets, often turning red"],
  ["sago palm (cycad)", "소철", "Stiff dark feathery fronds with needle-like leaflets from a rough trunk"],
  ["ardisia pusilla", "산호수", "Low creeping plant with toothed hairy oval leaves, red berries"],
  ["ardisia crenata or japonica", "백량금·자금우", "Glossy leaves with fine wavy or toothed edges and hanging red berries"],
  ["gardenia", "치자나무", "Glossy dark opposite oval leaves with strong parallel side veins, white flowers"],
  ["pittosporum tobira", "돈나무", "Leathery spoon-shaped leaves with rolled edges clustered at branch tips"],
  ["bay laurel", "월계수", "Stiff matte dark narrow oval leaves with slightly wavy edges"],
  ["selaginella", "셀라지넬라", "Low mossy carpet of tiny scale-like fern leaves"],
  ["asparagus fern", "아스파라거스", "Airy cloud of fine needle-like green stems"],
  ["oxalis triangularis", "사랑초", "Three triangular purple or green leaflets per stalk"],
  ["other foliage plant", "그 밖의 식물", "A plant not covered by any other option"],
];
const FOLIAGE_HEALTH = [
  ["healthy", "건강해 보임", "Leaves and stems look normal with no visible damage. Natural variegation, holes, splits or colored patterns typical of the plant are healthy"],
  ["problem", "이상 증상 있음", "Visible spots, powder, mold, rot, abnormal discoloration, brown edges, pests, drooping or distortion that suggests disease, pests or poor growing conditions"],
  ["aging", "오래된 잎만 시드는 중", "Only one or two of the oldest lowest leaves are yellowing naturally, the rest looks normal"],
  ["unclear", "사진으로는 판단 불가", "The photos are too blurry, too distant or do not show enough of the plant to judge its health"],
];
const FOLIAGE_CAUSES = [
  ["leaf spot or anthracnose", "점무늬병·탄저병", "Brown or black spots or rings on leaves, often with yellow halos, that spread", "반점에 노란 테두리나 나이테 무늬가 있고 점점 커지는지 보세요."],
  ["bacterial soft rot", "무름병", "Water-soaked mushy dark tissue on the stem or leaf base", "무른 부분에서 물이 나오거나 나쁜 냄새가 나는지 보세요."],
  ["powdery mildew", "흰가루병", "White flour-like coating on leaves or stems", "흰 가루가 손가락으로 문지르면 묻어나는지 보세요."],
  ["virus", "바이러스병", "Irregular mosaic mottling with distorted or stunted new leaves, unlike the plant's normal variegation", "새잎도 얼룩지고 뒤틀리는지 보세요. 원래 무늬종인지도 확인하세요."],
  ["overwatering or root rot", "과습·뿌리썩음", "Soft yellow lower leaves, drooping although the soil is wet, dark stem base", "흙이 젖어 있는데도 처지는지, 화분 밑에서 냄새가 나는지 보세요."],
  ["underwatering", "물 부족", "Drooping or curling leaves with dry crisp edges, dry soil pulling away from the pot", "흙 속 2~3cm까지 말라 있고 화분이 가벼운지 확인하세요."],
  ["low humidity", "공기 건조", "Only the tips or margins of leaves are brown and crisp, the rest is normal", "잎끝만 마르는지, 난방기나 에어컨 바람이 닿는지 보세요."],
  ["nutrient deficiency", "영양 부족", "Even paling or yellowing between green veins without spots", "잎맥은 초록인데 사이만 노란지, 분갈이한 지 오래됐는지 보세요."],
  ["sunburn", "햇볕에 탐", "Bleached, pale or brown dry patches on the parts facing the light", "창 쪽을 향한 잎만 탔는지 보세요."],
  ["low light", "빛 부족", "Long thin stretched stems, small pale new leaves, leaning toward light", "줄기 마디가 길어지고 창 쪽으로 기우는지 보세요."],
  ["cold damage", "냉해", "Dark, water-soaked or translucent blackened areas on leaves after cold exposure", "최근 찬 창가나 베란다에 두었는지 떠올려 보세요."],
  ["mealybugs or scale insects", "깍지벌레", "White cottony clumps or brown bumps on stems, leaf joints or veins, sticky residue", "줄기와 잎 사이에 흰 솜이나 갈색 돌기, 끈적임이 있는지 보세요."],
  ["spider mites", "응애", "Fine pale dots all over the leaf, dull color, thin webbing", "잎 뒷면에 거미줄이나 움직이는 작은 점이 있는지 보세요."],
  ["thrips", "총채벌레", "Silvery scratched streaks with tiny black dots on leaves, deformed new leaves", "은빛으로 긁힌 자국 위에 검은 점이 있는지 보세요."],
  ["unclear", "원인 판단 불가", "The photos do not show clear evidence for any other option", "증상이 있는 부분을 가까이서 밝게 다시 찍어 보세요."],
];

// 사진 세 장(main, detail, whole)으로 세 단계를 판정하는 탭.
// parts: 칸마다 [Jev에 보내는 이름, 화면 제목, 화면 설명]
export const PLANTS = {
  flower: {
    options: PRESETS.flower, health: FLOWER_HEALTH, causes: FLOWER_CAUSES,
    noun: "꽃",
    ask: "The photos show one plant. Which flower is it?",
    fits: "Is there a real flower or flowering plant in `flower_photo`?",
    parts: {
      main: ["flower_photo", "꽃", "꽃이 크게 나온 사진"],
      detail: ["leaf_photo", "잎", "이상한 부분을 가까이"],
      whole: ["whole_photo", "전체", "화분이나 흙까지"],
    },
  },
  foliage: {
    options: FOLIAGE, health: FOLIAGE_HEALTH, causes: FOLIAGE_CAUSES,
    noun: "식물",
    ask: "The photos show one plant. Which foliage plant is it? Judge by leaf shape, pattern and growth habit.",
    fits: "Is there a real plant with visible leaves in `leaf_photo`?",
    parts: {
      main: ["leaf_photo", "잎", "잎 모양이 잘 보이는 사진"],
      detail: ["symptom_photo", "이상한 곳", "반점이나 변색을 가까이"],
      whole: ["whole_photo", "전체", "화분이나 흙까지"],
    },
  },
};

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

// photos: { main, detail, whole } 중 있는 것만. 세 장은 모든 단계에 똑같이 쓴다.
function plantState(plant, photos) {
  const state = {};
  const assets = {};
  for (const [slot, [name]] of Object.entries(plant.parts)) {
    if (!photos[slot]) continue;
    const ref = `upload-plant-${slot}-1`;
    state[name] = ref;
    assets[ref] = asset(photos[slot]);
  }
  return { state, assets };
}
export function buildPlantRequest(kind, photos) {
  const plant = PLANTS[kind];
  return {
    model: MODEL,
    ...plantState(plant, photos),
    questions: {
      fits: { type: "noul", instructions: plant.fits },
      pick: { type: "choice", instructions: plant.ask, criteria: criteria(plant.options) },
      health: { type: "choice", instructions: "The photos show one plant. What is its visible health condition?", criteria: criteria(plant.health) },
    },
  };
}
export function buildCauseRequest(kind, photos, name) {
  const plant = PLANTS[kind];
  const { state, assets } = plantState(plant, photos);
  if (name) state.plant_name = name;
  return {
    model: MODEL,
    state,
    assets,
    questions: {
      cause: {
        type: "choice",
        instructions: "The photos show one plant with a visible problem. Which cause best matches the visible symptoms?",
        criteria: criteria(plant.causes),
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
