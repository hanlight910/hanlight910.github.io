// ============================================================
// 홈페이지 + CV 공통 데이터. 이 파일만 고치면 두 페이지 모두 반영됨.
// TODO 표시된 항목은 직접 확인 후 채우기. 빈 배열 [] 섹션은 화면에 안 나옴.
// ============================================================
window.PROFILE = {
  name: "Hanvit Lee",
  nameKo: "이한빛",
  position: "TODO: e.g. M.S. Student (B.S.–M.S. Integrated Program)",
  lab: { name: "Data Mining Lab (DMLab)", url: "TODO: lab homepage URL" },
  advisor: { name: "Prof. Jinhong Jung", url: "" },
  university: "Soongsil University, Seoul, Korea",
  email: "hanvitlee@soongsil.ac.kr",
  links: [
    { label: "GitHub", url: "https://github.com/hanlight910" },
    { label: "CV", url: "cv.html" },
    // { label: "Google Scholar", url: "TODO" },
    // { label: "LinkedIn", url: "TODO" },
  ],
  photo: "assets/profile.jpg",
  location: "Seoul, Korea",

  bio: "TODO: 2~3문장 자기소개. 예) I am a graduate student at Soongsil University, advised by Prof. Jinhong Jung. My research focuses on ...",

  interests: [
    "TODO: e.g. Recommender Systems",
    "TODO",
  ],

  news: [
    // { date: "2026.11", text: "..." },
  ],

  education: [
    // { period: "2026.03 – Present", degree: "M.S. in ...", school: "Soongsil University", note: "Advisor: Prof. Jinhong Jung" },
    // { period: "20XX.03 – 20XX.02", degree: "B.S. in ...", school: "Soongsil University" },
  ],

  // 저자: 본인 이름은 자동 굵게. equal: true → 공동 1저자 표시(*)
  // status: "published" | "accepted" | "submitted"
  //   submitted는 double-blind 원칙상 제목/저자 없이 topic만 표시됨
  publications: {
    international: [
      // { title: "...", authors: ["A", "Hanvit Lee", "Jinhong Jung"], venue: "WSDM 2027 (Findings)", status: "accepted", links: [{ label: "DOI", url: "https://doi.org/..." }] },
    ],
    domestic: [
      // { title: "...", authors: [...], venue: "KCC 2026", status: "published" },
    ],
    submitted: [
      // { topic: "Knowledge graph–based recommendation", venue: "" },
    ],
  },

  patents: [
    // { title: "...", inventors: ["..."], number: "10-20XX-XXXXXXX", status: "Filed", date: "20XX.XX" },
  ],

  reviewer: [
    // { venue: "...", year: "2026", role: "Sub-reviewer" },
  ],

  projects: [
    // { period: "2025 – 2026", title: "...", funder: "...", role: "..." },
  ],

  awards: [
    // { date: "20XX", title: "..." },
  ],

  skills: [
    // { category: "Languages", items: ["Python", "C++"] },
  ],
};
