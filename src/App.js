import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, useLocation } from "react-router-dom";
import { X, Linkedin, Github, Instagram, Mail } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import { PAGES } from './seo';

import profilePic from './assets/Profile_Pic.jpg';
import metaLogo from './assets/logos/meta.png';
import adobeLogo from './assets/logos/adobe.png';
import netflixLogo from './assets/logos/netflix-n.svg';

// Research Paper PDFs
import vlmPaperPdf from "./assets/papers/IEEE.pdf";
import bpPresentationPdf from "./assets/papers/ACEP_Presentation.pdf";
import moePaperPdf from "./assets/papers/MoE.pdf";
import moeSlidesPdf from "./assets/papers/MoE_Presentation.pdf";
import abstractPaperPdf from "./assets/papers/NLP.pdf";
import ece661Pdf from "./assets/papers/ECE661.pdf";
import ece661SlidesPdf from "./assets/papers/ECE661_Presentation.pdf";

// Project Assets
import wordGamePaper from "./assets/projects/word_game_engine.pdf";
import wordGameSlides from "./assets/projects/word_game_engine_presentation.pdf";
import miniAmazonPaperPdf from "./assets/projects/mini_amazon.pdf";

// Poster Thumbnails
import poster1photo from "./assets/thumb/thumb_p1.jpg";
import poster2photo from "./assets/thumb/thumb_p2.PNG";
import poster3photo from "./assets/thumb/thumb_p3.png";
import bpPosterPhoto from "./assets/thumb/thumb_bp.JPG";

// Poster PDFs
import poster1 from "./assets/posters/Fall_2023.pdf";
import poster2 from "./assets/posters/Spring_2024.pdf";
import poster3 from "./assets/posters/Spring_2025.pdf";
import slmPoster from "./assets/posters/NeurIPS_2026_SLM_Agents.pdf";

// Leadership
import witPhoto from "./assets/leadership/wit.png";
import taPhoto from "./assets/leadership/ta.png";

// Diagrams
import slmFig1 from "./assets/diagrams/slm-fig1.png";
import slmFig2 from "./assets/diagrams/slm-fig2.png";
import slmFig3 from "./assets/diagrams/slm-fig3.png";
import wsdmFig1 from "./assets/diagrams/wsdm-fig1.png";
import sblsOverview from "./assets/diagrams/sbls-overview.svg";
import cgadFramework from "./assets/diagrams/cgad-framework.png";
import cgadResults from "./assets/diagrams/cgad-results.png";
import cgadScatter from "./assets/diagrams/cgad-scatter.png";
import wordleDiagram from "./assets/diagrams/350-diagram.png";
import yiranchenDiagram from "./assets/diagrams/661-diagram.png";
import amazondiagram from "./assets/diagrams/amazon-diagram.png";
import amazondiagram2 from "./assets/diagrams/amazon-diagram2.png";
import bpdiagram from "./assets/diagrams/bp-diagram.png";
import lindiagram from "./assets/diagrams/lindiagram.png";
import lindiagram2 from "./assets/diagrams/lindiagram2.png";
import moediagram from "./assets/diagrams/moe-diagram.png";
import moed2 from "./assets/diagrams/moe-d2.png";
import moed3 from "./assets/diagrams/moe-d3.png";
import nlpdiagram from "./assets/diagrams/nlp-diagram.png";
import wordle from "./assets/diagrams/wordle.png";
import wordhunt from "./assets/diagrams/wordhunt.png";
import sbom from "./assets/diagrams/sbom.png";
import sbom2 from "./assets/diagrams/sbom2.png";

// --- Data ---

const portfolioData = {
  name: "Yuhe (Alice) Hu",
  home: {
    lead: "ML Research Engineer at Netflix, working on recommendation and personalization.",
    sub: "Previously at Meta and Adobe. Studied ECE and CS at Duke.",
    interests: "Machine learning, LLM post-training, reinforcement learning, recommender systems, personalization, ranking, and LLM agents and evaluation.",
  },
  profileImage: profilePic,
  contact: {
    email: "alice.yh7@outlook.com",
    linkedin: "https://linkedin.com/in/aliceh7",
    github: "https://github.com/aliceyh7",
    instagram: "https://www.instagram.com/alice.hyh/",
    cv: "#",
  },

  experience: [
    {
      company: "Netflix",
      logo: netflixLogo,
      role: "ML Research Engineer",
      team: "Recommendations & Personalization",
      link: "https://research.netflix.com/",
      tech: ["PyTorch", "CUDA", "Triton", "Distributed Training", "Retrieval", "Ranking"],
      points: [
        "Building ranking algorithms and models behind all recommendation canvases on Netflix.",
      ],
    },
    {
      company: "Meta",
      logo: metaLogo,
      role: "Software Engineer",
      link: "https://www.meta.com/",
      tech: ["Python", "Reinforcement Learning", "Evaluation", "Coding Models"],
      points: [
        "RL training environments and eval harnesses for Meta's coding models.",
        "Developer infra for subscriptions across Facebook, Instagram, WhatsApp, and Meta AI.",
        "Received \"Greatly Exceeds Expectations\" (GE) rating.",
      ],
    },
    {
      company: "Adobe",
      logo: adobeLogo,
      role: "Software Engineer",
      team: "Acrobat Sign",
      link: "https://www.adobe.com/sign",
      points: [
        "Credential and identity verification services for Adobe's e-signature platform.",
      ],
    },
  ],

  research: [
    // Kept out of search engines: the text lives in public/unlisted/, which
    // robots.txt blocks, and is loaded in the browser (see useResearch).
    { unlisted: "/unlisted/research-1.json", figure: sblsOverview },
    {
      year: "2026",
      title: "Quantization Effects on Tool-Failure Recovery Vary Across Prompts and Evaluation Designs",
      venue: "NeurIPS 2026 SLM-Agents Workshop · Paris, France",
      proceedingsPrefix: "To appear in",
      proceedings: "Proceedings of Machine Learning Research (PMLR)",
      status: "Published",
      links: { poster: slmPoster },
      description: "Shows that whether 4-bit quantization hurts an agent's recovery from tool failures flips with the prompt and the evaluation design, across Llama-3.1-8B and Qwen2.5-7B.",
      tags: ["LLM Agents", "Quantization", "Tool Use", "Evaluation", "Small Language Models"],
      diagrams: [
        { src: slmFig1, alt: "8-bit minus 4-bit recovery difference across models, prompts, and evaluation targets" },
        { src: slmFig2, alt: "One tool-chain task and the three injected fault conditions" },
        { src: slmFig3, alt: "Success rate by GGUF quantization level under clean execution and three fault conditions" },
      ],
    },
    {
      year: "2027",
      title: "Do Fewer Browser Requests Mean Shorter Runs? A Paired Audit of BrowseComp-Plus Trajectories",
      venue: "WSDM 2027 DeepSearch Workshop · Hong Kong, China",
      proceedingsPrefix: "To appear in",
      proceedings: "WSDM Companion '27 (ACM)",
      status: "Published",
      description: "Pairs two archived GPT-OSS-120B search-agent runs on each of 830 questions and shows that search count is an unreliable stand-in for run time: when search counts differed, the run with fewer searches took longer 17.2% of the time.",
      tags: ["LLM Agents", "Agentic Search", "Retrieval", "Evaluation", "Efficiency"],
      diagrams: [
        { src: wsdmFig1, alt: "Dense minus BM25 difference in search requests and elapsed minutes for each of 830 questions" },
      ],
    },
    {
      year: "2025",
      title: "Probing the Augmented Reality Scene Analysis Capabilities of Large Multimodal Models",
      venuePrefix: "Published in",
      venue: "IEEE Internet Computing",
      status: "Published",
      link: vlmPaperPdf,
      links: { paper: vlmPaperPdf },
      description: "Evaluates commercial multimodal models on AR scene quality using DiverseAR+, a 1,405-scene dataset, and proposes a hybrid cloud–edge system for real-time evaluation.",
      tags: ["AR/VR", "Multimodal", "Evaluation", "Edge/Cloud", "Vision-Language Models"],
      diagrams: [
        { src: lindiagram, alt: "Pipeline diagram" },
        { src: lindiagram2, alt: "System architecture diagram" },
        { src: poster3photo, alt: "Poster thumbnail" },
      ],
    },
    {
      year: "2025",
      title: "A Computational Model for Automated Blood Pressure Control in Critical Care",
      venuePrefix: "Published in",
      venue: "Annals of Emergency Medicine",
      presentations: [
        "American College of Emergency Physicians Scientific Assembly 2025",
        "Society for Academic Emergency Medicine Annual Meeting 2024",
      ],
      status: "Published",
      link: "https://www.annemergmed.com/current",
      links: {
        github: "https://github.com/aliceyh7/Autonomous-BP-for-Hypertensive-Crises",
        paper: "https://www.annemergmed.com/current",
        poster: bpPresentationPdf,
      },
      description: "A simulation model for closed-loop blood pressure control in critical care, aimed at stable automated regulation.",
      tags: ["Healthcare", "Control", "Simulation", "Critical Care"],
      diagrams: [
        { src: bpdiagram, alt: "System architecture diagram" },
        { src: bpPosterPhoto, alt: "Poster thumbnail" },
      ],
    },
    {
      year: "2026",
      title: "Counterfactual Group-Aware Debiasing for Fair Ad Ranking under Exposure Confounding",
      venuePrefix: "Published in",
      venue: "CAIBDA 2026 (IEEE)",
      status: "Published",
      link: "https://doi.org/10.1109/caibda70336.2026.11621270",
      links: { paper: "https://doi.org/10.1109/caibda70336.2026.11621270" },
      description: "A two-layer framework for learning to rank from biased clicks that stays competitive on Criteo and Avazu while reducing cross-group exposure disparity.",
      tags: ["Learning to Rank", "Counterfactual", "Fairness", "Computational Advertising"],
      diagrams: [
        { src: cgadFramework, alt: "Overview of the CGAD framework" },
        { src: cgadResults, alt: "NDCG@10 and exposure fairness gap vs. position bias strength" },
        { src: cgadScatter, alt: "Accuracy vs. fairness trade-off across configurations" },
      ],
    },
    {
      year: "2026",
      title: "Is Your Test-Time Learner Actually Learning? Error Correction in Trained TTT Layers",
      venue: "Manuscript",
      status: "Manuscript",
    },
  ],

  softwareProjects: [
    {
      type: "Course Project",
      title: "Quantized Backdoor Attacks on Mixture of Experts Models",
      venue: "ECE590: AI Security & Privacy",
      description:
        "A quantization-enabled backdoor attack for MoE models where malicious behavior is dormant in FP32 but activates after low-bit quantization (INT8/INT4). We study how quantization scope (experts vs. gate vs. whole model) affects clean accuracy and attack persistence.",
      tags: ["Security", "MoE", "Quantization", "Adversarial ML"],
      links: { github: "https://github.com/linrally/moe-backdoor", paper: moePaperPdf, slides: moeSlidesPdf },
      diagrams: [
        { src: moediagram, alt: "Attack overview diagram" },
        { src: moed2, alt: "Methodology A" },
        { src: moed3, alt: "Methodology B" },
      ],
    },
    {
      type: "Course Project",
      title: "Predicting Research Domains from Titles and Abstracts Using ArXiv Data",
      venue: "ECE684: Natural Language Processing",
      description:
        "Classifying ArXiv papers into CS subfields from titles and abstracts, comparing Multinomial Naive Bayes, Doc2Vec+MLP, and an LSTM model, with a focus on the trade-offs between lightweight baselines and neural approaches.",
      tags: ["NLP", "Text Classification", "ArXiv"],
      links: { paper: abstractPaperPdf, github: "https://github.com/aliceyh7/ECE684-Research-Abstract-Classifier" },
      diagrams: [{ src: nlpdiagram, alt: "Model architecture diagram" }],
    },
    {
      type: "Course Project",
      title: "Adaptive Model Optimization for Audio Classification on Edge Devices",
      venue: "ECE661: Deep Neural Networks",
      description:
        "Optimizing a ResNet-152 music-genre classifier (GTZAN) for Raspberry Pi deployment using FP16/INT8 and dynamic quantization, reducing latency and memory use with minimal accuracy loss.",
      tags: ["Edge ML", "Quantization", "Audio"],
      links: { paper: ece661Pdf, slides: ece661SlidesPdf, github: "https://github.com/aliceyh7/ece661_final_project" },
      diagrams: [{ src: yiranchenDiagram, alt: "Optimization pipeline diagram" }],
    },
    {
      type: "Hardware / FPGA",
      title: "MIPS Pipelined Processor & Word Game Engine",
      description:
        "A 5-stage pipelined MIPS-style processor deployed on FPGA, with a word game engine (Wordle and Word Hunt) running entirely as MIPS assembly on the processor. Keyboard input and VGA output are handled via memory-mapped I/O.",
      tags: ["FPGA", "Verilog", "MIPS Assembly", "Pipelining", "MMIO"],
      links: { slides: wordGameSlides, github: "https://github.com/ben594/word-game-engine", paper: wordGamePaper },
      diagrams: [
        { src: wordle, alt: "Word Game Engine architecture" },
        { src: wordhunt, alt: "Word Hunt on the engine" },
        { src: wordleDiagram, alt: "MIPS processor and game engine architecture" },
      ],
    },
    {
      type: "Security / Supply Chain",
      title: "SBOM & Software Supply-Chain Security",
      description:
        "How Software Bills of Materials fit into modern supply-chain defense: an analysis of common risk points (dependencies, provenance, build integrity) and a practical workflow for generating and consuming SBOMs during development and release.",
      tags: ["SBOM", "Supply Chain Security", "DevSecOps", "CI/CD"],
      links: { video: "https://www.youtube.com/watch?v=6gWMghLFA-Y&t=3s" },
      diagrams: [
        { src: sbom, alt: "SBOM generation/consumption pipeline" },
        { src: sbom2, alt: "SBOM pipeline detail" },
      ],
    },
    {
      type: "Full-Stack Systems",
      title: "MiniAmazon — Marketplace for Duke Students",
      description:
        "A mini e-commerce platform for Duke students: product browsing and search, listings, carts, purchasing flows, and order history, with an emphasis on data modeling, transactional workflows, and reliable APIs.",
      tags: ["Full-Stack", "SQL", "REST APIs", "Transactions"],
      links: {
        github: "https://github.com/Starfarmer2/316MiniAmazon/blob/main/README_MS4.md",
        paper: miniAmazonPaperPdf,
        demo: "https://www.youtube.com/watch?v=cWb1-RL9Uj4&feature=youtu.be",
      },
      diagrams: [
        { src: amazondiagram, alt: "System architecture diagram" },
        { src: amazondiagram2, alt: "Database schema diagram" },
      ],
    },
  ],

  posters: [
    {
      title: "Closed-Loop Blood Pressure Control in Critical Care",
      date: "Fall 2025",
      file: bpPresentationPdf,
      thumb: bpPosterPhoto,
      desc: "A computational control model for autonomous drug delivery to stabilize blood pressure in hypertensive crises.",
    },
    {
      title: "Vision-Language Model-Based Evaluation of Shadows & Lighting in AR Scenes",
      date: "Spring 2025",
      file: poster3,
      thumb: poster3photo,
      desc: "Evaluating the perceptual realism of AR scenes using GPT-4o, compared to traditional CNN methods.",
    },
    {
      title: "IoT Camera-Assisted Localization for AR in Simulated and Real-World Environments",
      date: "Spring 2024",
      file: poster2,
      thumb: poster2photo,
      desc: "Improving AR tracking precision by integrating third-view IoT camera data via YOLOv5.",
    },
    {
      title: "Using Synthetic Data & Simulation to Enhance Object Detection Algorithms in Indoor Environments",
      date: "Fall 2023",
      file: poster1,
      thumb: poster1photo,
      desc: "Leveraging Unity and Meta Quest 3 to generate high-fidelity synthetic datasets for robust object detection.",
    },
  ],

  leadership: [
    {
      role: "Teaching Assistant (CS & ECE)",
      org: "Duke University",
      desc: "Teaching Assistant for 6 semesters at Duke, supporting students through office hours, recitations, and grading across core CS/ECE courses.",
      details: [
        "Design & Analysis of Algorithms (Fall 2024, Spring 2025)",
        "Signals & Systems (Spring 2023, Fall 2024)",
        "Semiconductors & Microelectronics (Fall 2025)",
        "Data Structures & Algorithms (Spring 2022, Fall 2023)",
      ],
      photo: taPhoto,
    },
    {
      role: "President",
      org: "Duke Women in Technology",
      desc: "Led Duke's Women in Tech community by organizing mentorship, workshops, and recruiting events, and partnering with sponsors to expand opportunities for members.",
      link: { href: "https://www.instagram.com/dukewit/", label: "@dukewit" },
      photo: witPhoto,
    },
  ],

  awards: {
    universityHonorsAndScholarships: [
      "Dean's List with Distinction, Duke University",
      "Duke Technology Scholar – Women in Technology Scholarship (Spring 2024, Spring 2025)",
      "Dean's Merit Award, University of Toronto – $10,000 scholarship for secondary school academic achievement",
      "President's Scholarship of Distinction, University of Waterloo – $5,000 entrance merit-based scholarship",
      "Alumni Women in Technology Entrance Scholarship, University of Waterloo – $5,000 entrance award recognizing academic merit and leadership in technology",
    ],
    nationalAndInternational: [
      "Top 100 in North America – CHEM13 News Chemistry Competition (University of Waterloo)",
      "Top 2% Nationwide – Canadian Senior Mathematics Contest (CEMC, 18,000 participants)",
      "Top 3% Nationwide – Euclid Mathematics Contest (CEMC, 20,000 participants)",
      "AP National Scholar with Distinction – Received score of 4 or 5 on fifteen AP exams",
    ],
  },
};

const HOME_RESEARCH = 4;

// --- Unlisted research entries ---

const loadedEntries = {}; // url -> entry, or null if it failed to load

const loadEntry = async ({ unlisted, figure }) => {
  try {
    const res = await fetch(unlisted);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const { figureAlt, ...entry } = await res.json();
    loadedEntries[unlisted] = { ...entry, diagrams: [{ src: figure, alt: figureAlt }] };
  } catch {
    loadedEntries[unlisted] = null;
  }
};

// Research entries in order. Unlisted ones are { pending: true } until loaded,
// so their text is never in the prerendered HTML.
const useResearch = () => {
  const [, refresh] = useState(0);
  useEffect(() => {
    let active = true;
    const missing = portfolioData.research.filter((r) => r.unlisted && !(r.unlisted in loadedEntries));
    if (missing.length > 0) {
      Promise.all(missing.map(loadEntry)).then(() => { if (active) refresh((n) => n + 1); });
    }
    return () => { active = false; };
  }, []);
  return portfolioData.research
    .map((r) => {
      if (!r.unlisted) return r;
      return r.unlisted in loadedEntries ? loadedEntries[r.unlisted] : { pending: true, title: r.unlisted };
    })
    .filter(Boolean);
};

// --- Small building blocks ---

const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const SectionHeading = ({ id, children }) => (
  <div className="mb-8 border-b border-sand pb-3">
    <h2 id={id} className="font-serif text-2xl md:text-3xl text-ink">{children}</h2>
  </div>
);

const TextLink = ({ href, children, external = true }) => {
  if (!href || href === "#") return null;
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="text-forest underline decoration-sand underline-offset-4 hover:decoration-forest transition-colors"
    >
      {children}
    </a>
  );
};

const LINK_LABELS = [
  ["paper", "Paper"],
  ["scholar", "Google Scholar"],
  ["slides", "Slides"],
  ["poster", "Poster"],
  ["demo", "Demo"],
  ["video", "Video"],
  ["github", "Code"],
];

const ProjectLinks = ({ links = {} }) => {
  const items = LINK_LABELS.filter(([key]) => links[key] && links[key] !== "#");
  if (items.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
      {items.map(([key, label]) => (
        <TextLink key={key} href={links[key]}>{label}</TextLink>
      ))}
    </div>
  );
};

const ProjectCard = ({ project, onOpenDiagrams }) => (
  <article id={slug(project.title)} className="scroll-mt-20 bg-paper border border-sand rounded-md p-6 flex flex-col gap-4">
    <div>
      <p className="text-xs uppercase tracking-widest text-muted mb-2">{project.type}</p>
      <h3 className="font-serif text-xl leading-snug text-ink">{project.title}</h3>
      {project.venue && <p className="text-sm text-muted mt-1">{project.venue}</p>}
    </div>

    <p className="text-sm leading-relaxed text-ink/80">{project.description}</p>

    {project.diagrams?.length > 0 && (
      <div className="grid grid-cols-3 gap-2">
        {project.diagrams.slice(0, 3).map((d, i) => (
          <button
            type="button"
            key={i}
            onClick={() => onOpenDiagrams?.(project)}
            className="rounded border border-sand bg-white overflow-hidden hover:border-forest transition-colors"
            title={d.alt || "Figure"}
          >
            <img src={d.src} alt={d.alt || `Figure ${i + 1}`} className="w-full h-20 object-contain p-1" loading="lazy" />
          </button>
        ))}
      </div>
    )}

    <p className="text-xs text-muted">{project.tags.join(" · ")}</p>

    <div className="mt-auto pt-3 border-t border-sand">
      <ProjectLinks links={project.links} />
    </div>
  </article>
);

const ResearchEntry = ({ item, onOpenDiagrams }) => {
  const hasBody = item.description || item.diagrams?.length > 0;
  return (
    <li id={slug(item.title)} className="scroll-mt-20 py-7 first:pt-0 flex flex-col md:flex-row gap-2 md:gap-8">
      <span className="text-sm text-muted md:w-14 flex-shrink-0 font-mono md:pt-1">{item.year}</span>
      <div className="flex-1 min-w-0">
        <h3 className="font-serif text-xl leading-snug text-ink">
          {item.link && item.link !== "#" ? (
            <a href={item.link} target="_blank" rel="noreferrer" className="hover:text-forest transition-colors">{item.title}</a>
          ) : item.title}
        </h3>
        <p className="text-base mt-1.5">
          {item.status === "Under review" ? (
            <span className="italic text-muted">Under review at <span className="not-italic font-medium text-forest">{item.venue}</span></span>
          ) : item.status === "Manuscript" ? (
            <span className="italic text-muted">Manuscript</span>
          ) : (
            <>
              {item.venuePrefix && <span className="text-muted">{item.venuePrefix} </span>}
              <span className="font-medium text-forest">{item.venue}</span>
            </>
          )}
        </p>
        {item.proceedings && (
          <p className="text-sm mt-1">
            {item.proceedingsPrefix && <span className="text-muted">{item.proceedingsPrefix} </span>}
            <span className="font-medium text-forest">{item.proceedings}</span>
          </p>
        )}
        {item.presentations?.map((v) => (
          <p key={v} className="text-sm mt-1">
            <span className="text-muted">Presented at </span>
            <span className="font-medium text-forest">{v}</span>
          </p>
        ))}

        {hasBody && (
          <div className="mt-3 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto] gap-5 items-start">
            {item.description && (
              <p className="text-sm leading-relaxed text-ink/80 max-w-2xl">{item.description}</p>
            )}
            {item.diagrams?.length > 0 && (
              <div className="flex gap-2 md:justify-end">
                {item.diagrams.slice(0, 3).map((d, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => onOpenDiagrams?.(item)}
                    className="w-24 h-16 md:w-28 md:h-20 flex-shrink-0 rounded border border-sand bg-white overflow-hidden hover:border-forest transition-colors"
                    title={d.alt || "Figure"}
                  >
                    <img src={d.src} alt={d.alt || `Figure ${i + 1}`} className="w-full h-full object-contain p-1" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {(item.tags?.length > 0 || item.links) && (
          <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1">
            <ProjectLinks links={item.links} />
            {item.tags?.length > 0 && <span className="text-xs text-muted">{item.tags.join(" · ")}</span>}
          </div>
        )}
      </div>
    </li>
  );
};

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-ink/70 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-paper rounded-md w-full h-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col border border-sand"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-end p-2">
          <button onClick={onClose} className="p-2 text-muted hover:text-ink transition-colors" aria-label="Close">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="flex-grow overflow-auto px-6 pb-6">{children}</div>
      </div>
    </div>
  );
};

const FiguresModal = ({ project, onClose }) => (
  <Modal isOpen={!!project} onClose={onClose}>
    {project && (
      <div>
        <h3 className="font-serif text-2xl text-ink">{project.title}</h3>
        <p className="text-sm text-muted mt-1">{project.venue || project.type}</p>
        <div className="mt-6 space-y-6">
          {(project.diagrams || []).map((d, i) => (
            <figure key={i} className="border border-sand rounded bg-white overflow-hidden">
              <a href={d.src} target="_blank" rel="noreferrer" title="Open image in new tab">
                <img src={d.src} alt={d.alt || `Figure ${i + 1}`} className="w-full object-contain max-h-[70vh]" loading="lazy" />
              </a>
              <figcaption className="px-4 py-3 text-sm text-muted">{d.alt || `Figure ${i + 1}`}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    )}
  </Modal>
);

const PdfPage = ({ title, src }) => (
  <div className="min-h-screen bg-cream">
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h1 className="font-serif text-xl text-ink">{title}</h1>
        <a href={src} target="_blank" rel="noreferrer" className="px-3 py-2 rounded bg-forest text-cream text-sm hover:bg-forest-dark">
          Open / Download
        </a>
      </div>
      <div className="bg-paper border border-sand rounded-md overflow-hidden">
        <iframe src={src} title={title} style={{ width: "100%", height: "85vh", border: 0 }} />
      </div>
    </div>
  </div>
);

// --- Page shell ---

const NAV = [
  ["/", "Home"],
  ["/experience", "Experience"],
  ["/research", "Research"],
  ["/projects", "Projects"],
];

const linkClass = "text-forest underline decoration-sand underline-offset-4 hover:decoration-forest transition-colors";

const Page = ({ children }) => (
  <div className="min-h-screen bg-cream text-ink font-sans pb-20">
    <div className="max-w-5xl mx-auto px-6 md:px-10">
      <nav className="flex flex-wrap gap-x-8 gap-y-2 pt-10 md:pt-14 pb-8 text-[15px]">
        {NAV.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              isActive
                ? "text-ink underline decoration-forest decoration-2 underline-offset-8"
                : "text-muted hover:text-ink transition-colors"
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <main>{children}</main>
    </div>
  </div>
);

const PageTitle = ({ children }) => (
  <h1 className="font-serif text-4xl text-ink pb-4 mb-8 border-b border-sand">{children}</h1>
);

// --- Home page ---

const HomePage = () => {
  const { contact, home } = portfolioData;
  const featured = useResearch().slice(0, HOME_RESEARCH);
  return (
    <Page>
      <section className="flex flex-col md:flex-row md:items-center gap-8 md:gap-14 pt-2 md:pt-6">
        <img
          src={portfolioData.profileImage}
          alt={portfolioData.name}
          className="w-40 h-40 md:w-60 md:h-60 flex-shrink-0 rounded-full object-cover border border-sand"
        />
        <div className="min-w-0">
          <h1 className="font-serif text-5xl md:text-6xl leading-[1.05] text-ink">{portfolioData.name}</h1>
          <p className="mt-5 text-lg md:text-xl leading-relaxed text-ink/90 max-w-xl">{home.lead}</p>
          <p className="mt-1 text-base md:text-lg leading-relaxed text-muted max-w-xl">{home.sub}</p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted max-w-xl">
            <span className="font-medium text-ink">Research interests:</span> {home.interests}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            {portfolioData.experience.map((exp) => (
              <Link
                key={exp.company}
                to="/experience"
                title={`${exp.role}, ${exp.company}`}
                className="w-11 h-11 rounded-md border border-sand bg-white p-2 flex items-center justify-center hover:border-forest transition-colors"
              >
                <img src={exp.logo} alt={`${exp.company} logo`} className="w-full h-full object-contain" />
              </Link>
            ))}
            <span className="hidden sm:block w-px h-6 bg-sand" aria-hidden="true" />
            <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-ink hover:text-forest transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-ink hover:text-forest transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href={contact.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="text-ink hover:text-forest transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href={`mailto:${contact.email}`} aria-label="Email" className="text-ink hover:text-forest transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      <section className="mt-14 md:mt-20">
        <div className="flex items-baseline justify-between gap-4 border-b border-sand pb-3 mb-8">
          <h2 className="font-serif text-2xl md:text-3xl text-ink">Recent work</h2>
          <Link to="/research" className={`${linkClass} text-sm`}>See more</Link>
        </div>
        <ol className="divide-y divide-sand">
          {featured.map((item) => {
            if (item.pending) return <li key={item.title} aria-hidden="true" className="h-56" />;
            const to = `/research#${slug(item.title)}`;
            const figure = item.diagrams?.[0];
            return (
              <li key={item.title} className="py-8 first:pt-0 flex items-start gap-8 md:gap-12">
                <div className="flex-1 min-w-0">
                  <h3 className="font-serif text-2xl leading-snug text-ink">
                    <Link to={to} className="hover:text-forest transition-colors">{item.title}</Link>
                  </h3>
                  <p className="mt-2 text-lg">
                    {item.venuePrefix && <span className="text-muted">{item.venuePrefix} </span>}
                    <span className="font-medium text-forest">{item.venue}</span>
                  </p>
                  {item.proceedings && (
                    <p className="mt-1 text-base">
                      {item.proceedingsPrefix && <span className="text-muted">{item.proceedingsPrefix} </span>}
                      <span className="font-medium text-forest">{item.proceedings}</span>
                    </p>
                  )}
                  {item.description && (
                    <p className="mt-3 text-[15px] leading-relaxed text-ink/75 max-w-2xl">{item.description}</p>
                  )}
                </div>
                {figure && (
                  <Link
                    to={to}
                    aria-hidden="true"
                    tabIndex={-1}
                    className="hidden sm:block w-40 md:w-48 flex-shrink-0 aspect-[4/3] rounded border border-sand bg-white overflow-hidden hover:border-forest transition-colors"
                  >
                    <img src={figure.src} alt="" className="w-full h-full object-contain p-2" loading="lazy" />
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
        <div className="mt-2 pt-6 border-t border-sand">
          <Link to="/research" className={linkClass}>See more</Link>
        </div>
      </section>
    </Page>
  );
};

// --- Research page ---

const ResearchPage = () => {
  const [projectModal, setProjectModal] = useState(null);
  const [posterModal, setPosterModal] = useState(null);
  const research = useResearch();
  const { hash } = useLocation();
  const ready = !research.some((item) => item.pending);
  // Entries that load late may be the target of the link, or push it down.
  useEffect(() => {
    if (ready && hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [ready, hash]);
  return (
    <Page>
      <PageTitle>Research</PageTitle>
      <ol className="divide-y divide-sand">
        {research.map((item) => (item.pending
          ? <li key={item.title} aria-hidden="true" className="h-48" />
          : <ResearchEntry key={item.title} item={item} onOpenDiagrams={setProjectModal} />
        ))}
      </ol>

      <section className="mt-16">
        <SectionHeading id="posters">Posters</SectionHeading>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {portfolioData.posters.map((poster) => (
            <button
              key={poster.title}
              type="button"
              onClick={() => setPosterModal(poster)}
              className="text-left group"
            >
              <div className="aspect-[4/3] overflow-hidden rounded border border-sand bg-white">
                <img src={poster.thumb} alt={`Thumbnail for ${poster.title}`} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <p className="mt-3 text-xs text-muted">{poster.date}</p>
              <h3 className="text-sm font-medium leading-snug mt-1 group-hover:text-forest transition-colors">{poster.title}</h3>
            </button>
          ))}
        </div>
      </section>

      <Modal isOpen={!!posterModal} onClose={() => setPosterModal(null)}>
        {posterModal && (
          <div className="flex flex-col h-full">
            <h3 className="font-serif text-xl text-ink mb-1">{posterModal.title}</h3>
            <p className="text-sm text-muted mb-4">{posterModal.desc}</p>
            <iframe
              src={posterModal.file}
              title={posterModal.title}
              className="w-full flex-grow border border-sand rounded"
              style={{ minHeight: "600px" }}
            />
            <div className="mt-4 text-sm">
              <TextLink href={posterModal.file}>Download poster ({posterModal.date})</TextLink>
            </div>
          </div>
        )}
      </Modal>
      <FiguresModal project={projectModal} onClose={() => setProjectModal(null)} />
    </Page>
  );
};

// --- Experience page ---

const ExperiencePage = () => (
  <Page>
    <PageTitle>Experience</PageTitle>
    <div className="space-y-9">
      {portfolioData.experience.map((exp) => (
        <div key={exp.company} className="flex gap-4">
          <div className="w-10 h-10 flex-shrink-0 rounded border border-sand bg-white p-1.5 flex items-center justify-center">
            <img src={exp.logo} alt={`${exp.company} logo`} className="w-full h-full object-contain" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h2 className="font-serif text-xl font-semibold text-ink">
                {exp.link ? (
                  <a href={exp.link} target="_blank" rel="noreferrer" className="hover:text-forest transition-colors">
                    {exp.company}
                  </a>
                ) : exp.company}
              </h2>
              {exp.team && <span className="text-sm text-muted">{exp.team}</span>}
            </div>
            <p className="italic text-[15px] text-ink/80 mt-0.5">{exp.role}</p>
            {exp.points?.length > 0 && (
              <ul className="mt-2 space-y-1">
                {exp.points.map((p) => (
                  <li key={p} className="text-sm leading-relaxed text-ink/75">{p}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>

    <section className="mt-16">
      <SectionHeading id="leadership">Leadership & Teaching</SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {portfolioData.leadership.map((item) => (
          <div key={item.role} className="bg-paper border border-sand rounded-md overflow-hidden">
            <img src={item.photo} alt={item.role} className="w-full h-36 object-cover" loading="lazy" />
            <div className="p-5">
              <h3 className="font-serif text-lg text-ink">{item.role}</h3>
              <p className="text-sm text-muted mt-1">
                {item.org}
                {item.link && (
                  <>
                    {" · "}
                    <TextLink href={item.link.href}>{item.link.label}</TextLink>
                  </>
                )}
              </p>
              <p className="text-sm leading-relaxed text-ink/80 mt-3">{item.desc}</p>
              {item.details?.length > 0 && (
                <ul className="mt-3 space-y-1">
                  {item.details.map((d) => (
                    <li key={d} className="text-sm text-ink/80">{d}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>

    <section className="mt-16">
      <SectionHeading id="awards">Awards</SectionHeading>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div>
          <h3 className="text-xs uppercase tracking-widest text-muted mb-3">University Honors & Scholarships</h3>
          <ul className="space-y-2">
            {portfolioData.awards.universityHonorsAndScholarships.map((a) => (
              <li key={a} className="text-sm leading-relaxed text-ink/80">{a}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs uppercase tracking-widest text-muted mb-3">National & International</h3>
          <ul className="space-y-2">
            {portfolioData.awards.nationalAndInternational.map((a) => (
              <li key={a} className="text-sm leading-relaxed text-ink/80">{a}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  </Page>
);

// --- Projects page ---

const ProjectsPage = () => {
  const [projectModal, setProjectModal] = useState(null);
  return (
    <Page>
      <PageTitle>Projects</PageTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {portfolioData.softwareProjects.map((item) => (
          <ProjectCard key={item.title} project={item} onOpenDiagrams={setProjectModal} />
        ))}
      </div>
      <FiguresModal project={projectModal} onClose={() => setProjectModal(null)} />
    </Page>
  );
};

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const page = PAGES[pathname.replace(/\/+$/, "") || "/"];
    if (page) document.title = page.title;
  }, [pathname]);
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

export default function App({ Router = BrowserRouter }) {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/research" element={<ResearchPage />} />
        <Route path="/experience" element={<ExperiencePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/acep_poster" element={<PdfPage title="ACEP Poster" src={bpPresentationPdf} />} />
        <Route path="/fall_2023" element={<PdfPage title="Poster 1 (Fall 2023)" src={poster1} />} />
        <Route path="/spring_2024" element={<PdfPage title="Poster 2 (Spring 2024)" src={poster2} />} />
        <Route path="/spring_2025" element={<PdfPage title="Poster 3 (Spring 2025)" src={poster3} />} />
      </Routes>
      <Analytics />
    </Router>
  );
}
