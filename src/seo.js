// Per-page metadata. Used at build time by scripts/prerender.js and in the
// browser to keep the tab title right when moving between pages.
export const SITE = "https://alicehu.dev";

export const PAGES = {
  "/": {
    title: "Yuhe (Alice) Hu | Machine Learning, Personalization, Post-Training",
    description: "Yuhe (Alice) Hu is an ML Research Engineer at Netflix working on recommendation and personalization. Interests: LLM post-training, reinforcement learning, ranking.",
    index: true,
  },
  "/experience": {
    title: "Experience | Yuhe (Alice) Hu",
    description: "Yuhe (Alice) Hu's experience: recommendation ranking and personalization at Netflix, RL training environments and evals for coding models at Meta, and Adobe.",
    index: true,
  },
  "/research": {
    title: "Research | Yuhe (Alice) Hu",
    description: "Papers and posters by Yuhe (Alice) Hu, including an AAAI 2027 oral on open-world classification and work on LLM agents, quantization and multimodal models.",
    index: true,
  },
  "/projects": {
    title: "Projects | Yuhe (Alice) Hu",
    description: "Machine learning and software projects by Yuhe (Alice) Hu, with code, papers and slides.",
    index: true,
  },
  "/acep_poster": { title: "ACEP Poster | Yuhe (Alice) Hu", description: "ACEP poster by Yuhe (Alice) Hu." },
  "/fall_2023": { title: "Fall 2023 Poster | Yuhe (Alice) Hu", description: "Fall 2023 research poster by Yuhe (Alice) Hu." },
  "/spring_2024": { title: "Spring 2024 Poster | Yuhe (Alice) Hu", description: "Spring 2024 research poster by Yuhe (Alice) Hu." },
  "/spring_2025": { title: "Spring 2025 Poster | Yuhe (Alice) Hu", description: "Spring 2025 research poster by Yuhe (Alice) Hu." },
};

export const PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE}/#person`,
  name: "Yuhe Hu",
  alternateName: ["Alice Hu", "Yuhe (Alice) Hu", "Yuhe Alice Hu"],
  url: `${SITE}/`,
  image: `${SITE}/og.jpg`,
  jobTitle: "ML Research Engineer",
  worksFor: { "@type": "Organization", name: "Netflix" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Duke University" },
  knowsAbout: ["Machine learning", "LLM post-training", "Reinforcement learning", "Recommender systems", "Personalization", "Learning to rank", "LLM agents", "LLM evaluation", "Quantization", "Open-world classification"],
  sameAs: [
    "https://www.linkedin.com/in/aliceh7",
    "https://github.com/aliceyh7",
    "https://www.alphaxiv.org/@yuhe-hu",
  ],
};
