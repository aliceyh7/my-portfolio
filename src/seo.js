// Per-page metadata. Used at build time by scripts/prerender.js and in the
// browser to keep the tab title right when moving between pages.
export const SITE = "https://alicehu.dev";

export const PAGES = {
  "/": {
    title: "Yuhe (Alice) Hu | ML Research Engineer, Recommender Systems",
    description: "Yuhe (Alice) Hu is an ML Research Engineer at Netflix working on recommendation and personalization systems. Previously at Meta and Adobe. Studied ECE and CS at Duke.",
    index: true,
  },
  "/experience": {
    title: "Experience | Yuhe (Alice) Hu",
    description: "Yuhe (Alice) Hu's experience in machine learning and software engineering at Netflix, Meta and Adobe.",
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
  knowsAbout: ["Recommender systems", "Personalization", "Machine learning", "LLM agents", "Open-world classification"],
  sameAs: [
    "https://www.linkedin.com/in/aliceh7",
    "https://github.com/aliceyh7",
    "https://www.alphaxiv.org/@yuhe-hu",
  ],
};
