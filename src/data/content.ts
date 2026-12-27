export const links = {
  email: 'mailto:prakruthisb2@gmail.com',
  emailText: 'prakruthisb2@gmail.com',
  linkedin: 'https://www.linkedin.com/in/prakruthisb/',
  github: 'https://github.com/Prakruthisb',
} as const

export type ProjectLink = { label: string; href: string; primary?: boolean }

export type Project = {
  id: string
  index: string
  title: string
  titleItalic?: string
  tags: string
  lead?: string
  body: string
  stack?: string
  links: ProjectLink[]
  published?: boolean
}

export const projects: Project[] = [
  {
    id: 'doctalk',
    index: '01',
    title: 'DocTalk',
    tags: 'GenAI · RAG · Multilingual NLP · 2026',
    lead: 'Ask a document a question in Kannada, get the answer back in Kannada.',
    body:
      'Most document chatbots only work in English. DocTalk takes a PDF, DOCX or TXT, detects your language, runs RAG internally in English and replies in any of 8 Indian languages, with the source page shown, follow-up memory and sub-3-second answers.',
    stack: 'LangChain · FAISS · LLaMA 3.1 via Groq · Sarvam AI · Docker · HF Spaces',
    links: [
      { label: 'Live demo', href: 'https://prakruthisb-doctalk.hf.space/', primary: true },
      { label: 'View code', href: 'https://github.com/Prakruthisb/DocTalk' },
    ],
  },
  {
    id: 'fraud',
    index: '02',
    title: 'Fraud Detection',
    tags: 'Machine Learning · MLOps · Explainability · 2026',
    lead: '99.7% recall in a dataset where only 0.13% of transactions are fraud.',
    body:
      'An end-to-end system on 6.3M transactions. I engineered six domain features, compared five models with documented experiments and tuned XGBoost to miss just 4 frauds. It runs as a real-time FastAPI scoring service, with a dashboard that logs every prediction and explains each one with SHAP in plain English.',
    stack: 'XGBoost · SHAP · FastAPI · PostgreSQL · Docker · Render',
    links: [
      { label: 'Live API', href: 'https://transaction-fraud-detection-api.onrender.com/docs', primary: true },
      { label: 'API code', href: 'https://github.com/Prakruthisb/financial-fraud-detection-api' },
      { label: 'Dashboard code', href: 'https://github.com/Prakruthisb/financial-fraud-detection-streamlit' },
    ],
  },
  {
    id: 'portfolio',
    index: '03',
    title: 'Portfolio Analyzer',
    titleItalic: 'with RAG',
    tags: 'RAG · Finance',
    published: true,
    body:
      'An AI-powered virtual portfolio analyzer combining financial analytics with RAG-based document retrieval. Published in International Journal for Multidisciplinary Research (IJFMR), Volume 8, Issue 6, 2026.',
    links: [
      { label: 'Live Demo', href: 'https://ai-powered-virtual-portfolio-analyzer-with-rag.streamlit.app/', primary: true },
      { label: 'Read Research Paper', href: 'papers/research_paper.pdf', primary: true },
      { label: 'View code', href: 'https://github.com/Prakruthisb/AI-Powered-Virtual-Portfolio-Analyzer-with-RAG' },
    ],
  },
  {
    id: 'bharatvaani',
    index: '04',
    title: 'BharatVaani',
    tags: 'Speech · Translation · 8 Languages',
    body:
      "Speech-to-speech translation across Indian languages, without asking which one you're speaking. Sarvam AI detects it, billion-parameter IndicTrans2 translates (quantised to 4/8-bit to fit), and ElevenLabs speaks it back.",
    links: [
      { label: 'Live demo', href: 'https://prakruthisb-indian-speech-translator.hf.space/', primary: true },
      { label: 'View code', href: 'https://github.com/Prakruthisb/BharatVaani' },
    ],
  },
  {
    id: 'movies',
    index: '05',
    title: 'Real-time Movie Recommender',
    tags: 'Recommender · Data Pipeline',
    body:
      'Not a static Kaggle dataset: a pipeline that pulls new releases in seven Indian languages from TMDB every day, embeds them with SentenceTransformers and stores them in PostgreSQL, tested with pytest and scheduled on GitHub Actions.',
    links: [
      { label: 'Live demo', href: 'https://psb-movie-recommendation-engine.streamlit.app/', primary: true },
      { label: 'View code', href: 'https://github.com/Prakruthisb/Movie-Recommender-System' },
    ],
  },
]

export const moreProjects = [
  { label: 'Celebrity face matching', href: 'https://github.com/Prakruthisb/Matching-Celebrity-Detection-Of-Faces' },
  { label: 'Heart disease prediction', href: 'https://github.com/Prakruthisb/Heart-Disease-Prediction' },
  { label: 'Bulldozer price prediction', href: 'https://github.com/Prakruthisb/Bulldozer-Price-Prediction' },
]

export const skills = [
  'Retrieval-augmented generation',
  'LangChain & FAISS',
  'LLaMA 3.1 · Gemini',
  'XGBoost & SHAP',
  'Multilingual NLP',
  'FastAPI · Docker',
  'PyTorch',
  'PostgreSQL',
]
