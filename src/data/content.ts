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
      'A multilingual RAG application that lets users query documents and receive answers in 8 Indian languages with source references.',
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
      'An end-to-end fraud detection system trained on 6.3M transactions, deployed using XGBoost and FastAPI with SHAP explainability.',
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
      'An AI-powered investment portfolio analyzer using RAG to generate context-grounded financial insights.',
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
      "A speech-to-speech translation system supporting 8 Indian languages using speech recognition and neural translation.",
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
      '	A real-time movie recommendation system that retrieves, embeds and stores new releases using TMDB and PostgreSQL.',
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
