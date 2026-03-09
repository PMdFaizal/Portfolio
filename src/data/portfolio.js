export const SITE_PROFILE = {
  name: 'P. Md. Faizal',
  title: 'P. Md. Faizal — Data Scientist Portfolio',
  role: 'Aspiring Data Scientist',
  description: 'B.Tech CSE student focused on Data Science, analytics, and ML using Python and SQL for measurable outcomes.',
  ogDescription: 'Aspiring Data Scientist · Python/SQL · ETL · ML · SRM University Amaravati · 2026',
  email: 'faizalpmd.07@gmail.com',
  github: 'https://github.com/PMdFaizal',
  linkedin: 'https://www.linkedin.com/in/faizal-p-md-b13659258',
  resumePath: '/assets/Faizal_EN_Resume.pdf',
  university: 'SRM University Amaravati',
  graduation: 'Graduation 2026',
  location: 'Andhra Pradesh, India',
  timezone: 'IST (UTC+5:30)',
};

export const TECH_LIST = ['C++', 'Python', 'Java', 'SQL', 'MongoDB', 'Javascript', 'AWS', 'Databricks'];

export const TRUST_STRIP_ITEMS = ['Data Science Project Focus', 'Python · SQL · ETL', '7 Certifications'];

export const EXPERIENCE_ITEMS = [
  {
    date: '2025 · 4 mo',
    role: 'Research Project Intern (AXIPLAT)',
    org: 'SRM University AP · Under Dr. Sobin CC',
    desc: 'Built a data-driven age estimation workflow using OpenCV and CNN modeling, with emphasis on preprocessing, model evaluation, and real-time prediction reliability.',
    tags: ['Python', 'OpenCV', 'TensorFlow', 'Data Preprocessing', 'Model Evaluation'],
  },
  {
    date: '2025 · 3 mo',
    role: 'Social Impact Intern',
    org: 'ISCON Vijayawada',
    desc: 'Collaborated with volunteers and community stakeholders to execute social initiatives in time-constrained environments, strengthening communication, ownership, and team execution skills.',
    tags: ['Stakeholder Communication', 'Teamwork', 'Execution'],
  },
  {
    date: '2024 · 6 mo',
    role: 'Intern, Web Technology',
    org: 'Edunet',
    desc: 'Built web modules end-to-end (design, development, and testing) and translated user needs into structured implementation tasks with production-minded delivery.',
    tags: ['System Design', 'Implementation', 'Testing'],
  },
  {
    date: '2024 · 6 mo',
    role: 'SRM Global Consulting',
    org: 'Andhra Pradesh',
    desc: 'Completed Japanese language training and frequent coordinator interactions, improving reporting clarity, cross-cultural communication, and global team readiness.',
    tags: ['Japanese (JLPT N4)', 'Cross-Cultural Communication', 'Documentation'],
  },
];

export const PROJECT_CASE_STUDIES = [
  {
    slug: 'axiplat-age-verification',
    date: '2025 · 12',
    title: 'Data-Driven Age Verification System (AXIPLAT)',
    problem: 'Age-restricted digital platforms require reliable age prediction from visual data with low latency.',
    build:
      'Designed a computer-vision data pipeline with OpenCV preprocessing and TensorFlow/Keras age prediction, then integrated results into a real-time access decision workflow.',
    impact:
      'Delivered sub-second prediction with a reproducible validation flow, supporting safer digital access decisions based on model output.',
    impactMetric: { value: '<1s', label: 'Prediction Latency' },
    tags: ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'NumPy', 'Data Pipeline', 'Model Evaluation'],
    thumbnailVariant: 'variant-axiplat',
    media: {
      src: '/assets/projects/axiplat-age-verification.jpg',
      alt: 'Abstract biometric age verification interface with a face scan target and AI detection rings.',
    },
  },
  {
    slug: 'stock-forecasting-application',
    date: '2025 · 4',
    title: 'Stock Forecasting Application',
    problem: 'Analysts need interpretable short-term forecasts with risk context, not price prediction in isolation.',
    build:
      'Built a Streamlit analytics app with yfinance ingestion, ARIMA forecasting, CAPM risk modeling, and RSI/MACD diagnostics in a unified dashboard.',
    impact:
      'Delivered a single decision workflow combining forecast, volatility, and momentum signals for faster evidence-based analysis.',
    impactMetric: { value: '30 days', label: 'Forecast Horizon' },
    tags: ['Python', 'Streamlit', 'ARIMA', 'Plotly', 'Risk Modeling'],
    thumbnailVariant: 'variant-stock',
    media: {
      src: '/assets/projects/stock-forecast-dashboard.jpg',
      alt: 'Financial dashboard illustration with rising and falling market lines and data panels.',
    },
  },
  {
    slug: 'mental-health-sentiment-analysis',
    date: '2023 · 11',
    title: 'Sentiment Analysis for Mental Health',
    problem: 'Manual review misses early sentiment shifts in large-scale mental-health text streams.',
    build:
      'Implemented an NLP workflow with TF-IDF vectorization and comparative modeling (ANN, Decision Tree, KNN) across Reddit and Twitter datasets.',
    impact:
      'Reached 95.22% accuracy with ANN and produced reproducible evaluation artifacts to support scalable screening workflows.',
    impactMetric: { value: '95.22%', label: 'Model Accuracy (ANN)' },
    tags: ['Python', 'NLP', 'TF-IDF', 'ANN', 'Scikit-learn', 'Model Benchmarking'],
    thumbnailVariant: 'variant-mental',
    media: {
      src: '/assets/projects/mental-health-sentiment.jpg',
      alt: 'Mental health sentiment analysis concept with brain network, message bubbles, and signal lines.',
    },
  },
];

export function getProjectBySlug(slug) {
  return PROJECT_CASE_STUDIES.find((project) => project.slug === slug);
}

export function getProjectIndex(slug) {
  return PROJECT_CASE_STUDIES.findIndex((project) => project.slug === slug);
}
