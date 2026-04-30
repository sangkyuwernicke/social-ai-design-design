// Conversation script + persona templates + asset variants
// Drives the simulated chatbot flow.

const CONVERSATION = [
  {
    id: "intro",
    bot: {
      label: "ATELIER",
      text: "안녕하세요. 저는 Atelier, 페르소나 기반 소셜 캠페인 큐레이터예요.\n오늘 어떤 브랜드, 혹은 어떤 상품을 위한 페르소나를 그려볼까요?",
    },
    replies: [
      "프리미엄 비건 향수",
      "도심형 부띠끄 호텔",
      "직접 입력할게요",
    ],
  },
  {
    id: "audience",
    bot: {
      label: "Q · 01",
      text: "좋아요. 그럼 가장 먼저 닿고 싶은 사람은 누구인가요?\n나이대와 라이프스타일을 한 번에 골라주세요.",
    },
    replies: [
      "20대 후반 · 큐레이션 소비자",
      "30대 초반 · 도심 직장인",
      "40대 · 자기관리에 진심",
    ],
  },
  {
    id: "values",
    bot: {
      label: "Q · 02",
      text: "이 분이 가장 중요하게 여기는 가치는 무엇일까요?\n복수 선택 가능합니다.",
    },
    replies: [
      "지속가능성",
      "장인정신",
      "자기 표현",
      "여유로운 시간",
    ],
  },
  {
    id: "moments",
    bot: {
      label: "Q · 03",
      text: "그 분의 하루 중, 우리 브랜드가 끼어들면 가장 자연스러운 순간은?",
    },
    replies: [
      "퇴근 후 30분의 의식",
      "주말 오전의 산책",
      "여행지의 첫 아침",
    ],
  },
  {
    id: "tone",
    bot: {
      label: "Q · 04",
      text: "마지막으로, 메시지의 톤은 어떻게 잡고 싶으세요?",
    },
    replies: [
      "조용하고 시적인",
      "단단하고 도시적인",
      "따뜻하고 다정한",
    ],
  },
];

const PERSONA = {
  name: "Yuna",
  nameKo: "지윤",
  age: 31,
  city: "서울 · 한남동",
  role: "Curated Living Enthusiast",
  occupation: "브랜드 마케터",
  income: "연 7,200만원",
  status: "1인 가구 · 반려묘 1",
  values: ["지속가능성", "장인정신", "큐레이션"],
  habits: ["주 2회 러닝", "월 1회 전시 관람", "퇴근 후 향수 의식"],
  channels: ["Instagram", "월간 디에디트", "네이버 부동산 (취미용)"],
  pain: "정보가 너무 많아 진짜를 가려내는 게 힘들다.",
  desire: "내 시간과 공간에 어울리는 단 하나의 제안.",
  quote: "사는 것보다, 어울리는 걸 고르는 데 시간을 쓰고 싶어요.",
  brands: ["Aesop", "Le Labo", "Jo Malone", "현대카드 디자인 라이브러리"],
};

const ASSET_VARIANTS = [
  {
    id: "v1",
    label: "Editorial",
    headline: { ko: "당신의 저녁이, 향이 됩니다.", en: "An evening, distilled into a scent." },
    bg: "linear-gradient(135deg, #1F4A38 0%, #14201A 60%, #2C5C47 100%)",
    accent: "#D9C49B",
    caption: "지윤님의 30분, 향으로 머무르세요. — Atelier No. 07",
    label_cap: "Atelier · Édition Limitée",
    seal: "VII",
  },
  {
    id: "v2",
    label: "Sun-soaked",
    headline: { ko: "고른 시간, 단 하나의 향.", en: "Curated time, a singular scent." },
    bg: "linear-gradient(160deg, #EDE5D2 0%, #D9C49B 50%, #B89968 100%)",
    accent: "#1F4A38",
    caption: "주말 오전, 가장 조용한 산책에 어울리는 — Atelier No. 03",
    label_cap: "Atelier · Morning Edit",
    seal: "III",
  },
  {
    id: "v3",
    label: "Noir",
    headline: { ko: "당신만 아는 의식.", en: "A ritual only you know." },
    bg: "linear-gradient(135deg, #14201A 0%, #2C3A33 60%, #1F4A38 100%)",
    accent: "#B89968",
    caption: "퇴근 후 30분, 하루의 매듭을 짓는 향 — Atelier No. 11",
    label_cap: "Atelier · After Hours",
    seal: "XI",
  },
];

window.CONVERSATION = CONVERSATION;
window.PERSONA = PERSONA;
window.ASSET_VARIANTS = ASSET_VARIANTS;
