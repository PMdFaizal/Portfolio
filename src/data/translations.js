// English translations
export const en = {
  nav: {
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    technologies: 'Technologies',
    contact: 'Contact',
    toggleMenu: 'Toggle menu',
    closeMenu: 'Close menu',
    backToTop: 'Back to top'
  },
  hero: {
    kicker: 'Portfolio',
    role: 'Aspiring Data Scientist',
    description: 'I build Data Science solutions that convert raw data into reliable insights and measurable outcomes.',
    currentStatus: 'Focused on Data Scientist roles where I can apply Python/SQL ETL, analytics, and ML to business problems.',
    openToWork: 'Open to Data Science internships and collaboration projects',
    scrollToExplore: 'Scroll to explore',
    viewProjects: 'View Projects',
    contact: 'Contact'
  },
  about: {
    title: 'About Me',
    description: 'I am a B.Tech CSE student at SRM University Amaravati (2026) focused on Data Science. I work with Python, SQL, scikit-learn, TensorFlow, OpenCV, and Databricks fundamentals, and I value proactive ownership, respectful communication, and continuous learning.',
    stats: {
      yearsExperience: 'Years Experience',
      projectsCompleted: 'Projects Completed',
      certifications: 'Certifications',
      clientSatisfaction: 'Client Satisfaction'
    }
  },
  experience: {
    title: 'Experience'
  },
  projects: {
    title: 'Projects',
    caseStudy: 'View Case Study',
    featured: 'Featured',
    problem: 'Problem',
    whatIBuilt: 'What I built',
    impactHighlight: 'Impact Highlight'
  },
  technologies: {
    title: 'Technologies',
    certifications: 'Certifications',
    totalCertifications: 'Total Certifications',
    categories: {
      cloud: 'Cloud',
      web: 'Web',
      data: 'Data',
      language: 'Language'
    }
  },
  contact: {
    title: 'Get in Touch',
    description: 'Open to Data Scientist opportunities, internships, and global collaboration. Reach out via email or connect on LinkedIn.',
    email: 'Email',
    copyEmail: 'Copy Email',
    copied: 'Copied',
    linkedin: 'LinkedIn',
    github: 'GitHub'
  },
  footer: {
    rights: 'All rights reserved.',
    currentlyOpen: 'Open to Data Scientist opportunities'
  }
};

// Fallback translation (same as English for now)
export const ja = {
  ...en,
  nav: {
    about: '概要',
    experience: '経歴',
    projects: 'プロジェクト',
    technologies: '技術',
    contact: 'お問い合わせ',
    toggleMenu: 'メニュー切替',
    closeMenu: 'メニューを閉じる',
    backToTop: 'トップへ戻る'
  },
  hero: {
    kicker: 'ポートフォリオ',
    role: 'データサイエンティスト志望',
    description: '生データを信頼できる洞察と測定可能な成果に変えるデータサイエンスソリューションを構築しています。',
    currentStatus: 'Data Scientist 関連の役割を目指し、Python/SQL ETL、分析、ML を活用した課題解決に取り組んでいます。',
    openToWork: 'データサイエンス分野のインターン・協業募集中',
    scrollToExplore: 'スクロールして探索',
    viewProjects: 'プロジェクトを見る',
    contact: 'お問い合わせ'
  },
  about: {
    title: '私について',
    description: 'SRM University Amaravati の B.Tech CSE 学生（2026年卒）です。データサイエンスを軸に、Python、SQL、scikit-learn、TensorFlow、OpenCV、Databricks 基礎を活用し、主体性・協調性・継続学習を重視しています。',
    stats: {
      yearsExperience: '年の経験',
      projectsCompleted: '完了したプロジェクト',
      certifications: '認定資格',
      clientSatisfaction: '顧客満足度'
    }
  },
  experience: {
    title: '経歴'
  },
  projects: {
    title: 'プロジェクト',
    caseStudy: 'ケーススタディを見る',
    featured: '注目',
    problem: '課題',
    whatIBuilt: '構築したもの',
    impactHighlight: 'インパクト'
  },
  technologies: {
    title: '技術',
    certifications: '認定資格',
    totalCertifications: '認定資格総数',
    categories: {
      cloud: 'クラウド',
      web: 'Web',
      data: 'データ',
      language: '言語'
    }
  },
  contact: {
    title: 'お問い合わせ',
    description: 'データサイエンス分野の機会・インターン・グローバル協業に関心があります。メールまたは LinkedIn でご連絡ください。',
    email: 'メール',
    copyEmail: 'メールをコピー',
    copied: 'コピー済み',
    linkedin: 'LinkedIn',
    github: 'GitHub'
  },
  footer: {
    rights: '全著作権所有。',
    currentlyOpen: 'Data Scientist 関連の機会を募集中'
  }
};

export const translations = { en, ja };
