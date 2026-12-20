// ============================================================
// 홈페이지 + CV 공통 데이터. 이 파일만 고치면 두 페이지 모두 반영됨.
// TODO로 시작하는 값은 노란색으로 표시됨. 빈 배열 [] 섹션은 화면에 안 나옴.
// ============================================================
window.PROFILE = {
  name: "Hanvit Lee",
  nameKo: "이한빛",
  position: "Undergraduate Student at Soongsil University",
  lab: { name: "Data Mining Lab (DMLab)", url: "https://dmlab.ssu.ac.kr/" },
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

  bio: "I'm Hanvit Lee (이한빛), an undergraduate student in the School of AI Software at Soongsil University. I work as an undergraduate researcher in the Data Mining Lab under the supervision of Prof. Jinhong Jung. My research focuses on recommender systems, especially federated and graph-based recommendation.",

  interests: [
    "Recommender Systems",
    "Federated Recommendation",
    "Graph Machine Learning",
  ],

  news: [
    // { date: "2026.11", text: "..." },
  ],

  education: [
    { period: "Present", degree: "B.S. in AI Software", school: "Soongsil University" },
  ],

  experience: [
    { period: "Present", title: "Undergraduate Researcher", org: "Data Mining Lab, Soongsil University", note: "Advisor: Prof. Jinhong Jung" },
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
