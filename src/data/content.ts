const base = import.meta.env.BASE_URL

export const assets = {
  profile: `${base}assets/profile.png`,
  dashboard: `${base}assets/superstore-dashboard.png`,
  cv: `${base}assets/CV_Satria_Barintama_Suryaputra.pdf`,
}

// Verified links, taken from assets_raw/embed_dan_links.txt
export const links = {
  linkedin: 'https://www.linkedin.com/in/satria-barintama-suryaputra-003b72337/',
  github: 'https://github.com/satriabarintama15',
  tableauProfile: 'https://public.tableau.com/app/profile/satria.barintama/vizzes',
  tableauViz:
    'https://public.tableau.com/views/Superstore_Portfolio_Dashboard_Satria/SuperstoreExecutivePortfolio?:language=en-GB&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link',
  credly: 'https://www.credly.com/users/satria-barintama.6a08d654',
  email: 'satriabarintama15@gmail.com',
}

export const tableauEmbed = {
  placeholderId: 'viz1798195578260',
  scriptSrc: 'https://public.tableau.com/javascripts/api/viz_v1.js',
  params: {
    host_url: 'https%3A%2F%2Fpublic.tableau.com%2F',
    embed_code_version: '3',
    site_root: '',
    name: 'Superstore_Portfolio_Dashboard_Satria/SuperstoreExecutivePortfolio',
    tabs: 'no',
    toolbar: 'yes',
    static_image:
      'https://public.tableau.com/static/images/Su/Superstore_Portfolio_Dashboard_Satria/SuperstoreExecutivePortfolio/1.png',
    animate_transition: 'yes',
    display_static_image: 'yes',
    display_spinner: 'yes',
    display_overlay: 'yes',
    display_count: 'yes',
    language: 'en-GB',
  } as Record<string, string>,
}

export const stats = [
  { value: '680 hrs', label: 'Data Analyst Internship (Universitas Siber Asia)' },
  { value: '10,194', label: 'Audited Transactions (Tableau BI Case Study)' },
  { value: 'IT Specialist', label: 'Certified in Data Analytics (Certiport)' },
]

export const projects = [
  {
    title: 'Valorant Agent Recommendation System (ML & Streamlit App)',
    tags: ['Python', 'LightGBM', 'BeautifulSoup', 'Streamlit', 'Google Colab'],
    objective: 'Recommend agents for a team composition based on predicted win rate.',
    approach:
      'Scraped competitive match records from vlr.gg (6,587 clean map rows, expanded via symmetric augmentation to 10,538 training samples), engineered team composition features and tuned a LightGBM win-rate prediction model.',
    output: 'An interactive recommendation dashboard deployed in Streamlit.',
  },
  {
    title: 'New Student Admissions (PMB) Predictive Analytics & Segmentation',
    tags: ['Python', 'Random Forest', 'LightGBM', 'K-Means / K-Modes', 'BPS & APJII Data'],
    objective:
      'Support institutional reporting on enrollment, developed during a 680-hour MBKM Data Analyst internship at Universitas Siber Asia.',
    approach:
      'Combined institutional enrollment records with external BPS and APJII datasets, then trained enrollment prediction models.',
    output: 'Enrollment prediction models and prospective student clustering segments.',
  },
  {
    title: 'Public Sentiment Analysis on Pertamax Fuel Prices (Deep Learning)',
    tags: ['Python', 'LSTM', 'NLP', 'Hyperparameter Tuning', 'Confusion Matrix'],
    objective: 'Classify public sentiment regarding Pertamax fuel pricing.',
    approach: 'Implemented and tuned a Long Short-Term Memory (LSTM) neural network.',
    output: 'Classification performance evaluated through confusion matrix analysis.',
  },
  {
    title: 'Laptop Price Prediction: Random Forest vs. Support Vector Regression',
    tags: ['Python', 'Scikit-Learn', 'SVR', 'Random Forest', 'Regression Analysis'],
    objective: 'Estimate laptop prices from hardware specifications.',
    approach:
      'Benchmarked Random Forest against Support Vector Regression (SVR) on Kaggle hardware specification datasets.',
    output: 'A comparison of feature importance and predictive accuracy between the two models.',
  },
]

export const backgroundLead =
  'I’m Satria, someone who enjoys working with data and building practical software and applications.'

export const backgroundParagraphs = [
  'I’m an Information Systems student at Universitas Nasional with a curiosity for how data and technology can solve real problems. Along the way, I’ve gained hands-on experience as a Data Analyst Intern at Universitas Siber Asia and previously as a Lab Assistant and Hardware Technician at the Networking, Database, and Cloud Laboratory at Universitas Nasional, working across technical systems and operational data.',
  'My interests include data analytics, machine learning, and software and app development. I enjoy working with Python, SQL, and Tableau for analysis and dashboards, as well as exploring web and mobile app development using tools like Streamlit and Flutter. I’m always looking for opportunities to keep learning, improve my skills, and take on new challenges.',
]

export const experience = [
  {
    role: 'Data Analyst Intern',
    org: 'Universitas Siber Asia (via PT. Giat Inovasi Teknologi)',
    period: 'Mar 2026 – Aug 2026 (17 Weeks / 680 Hours MBKM)',
    text: 'Cleaned and analyzed New Student Admissions (PMB) data, integrated external BPS and APJII datasets, and built enrollment forecasting and clustering models using Random Forest, LightGBM, K-Means, and K-Modes.',
  },
  {
    role: 'Lab Assistant & Hardware Technician',
    org: 'Networking, Database, and Cloud Laboratory, Universitas Nasional',
    period: 'Past Campus Role',
    text: 'Handled PC assembly, hardware troubleshooting, software deployment, and technical proctoring for CBT, PLTI (TOEFL & TOEP), and BNSP certification exams.',
  },
]

export const credentials: { title: string; detail: string; href?: string }[] = [
  { title: 'B.Sc. (S1) in Information Systems', detail: 'Universitas Nasional (UNAS), Jakarta.' },
  {
    title: 'IT Specialist Certification in Data Analytics',
    detail: 'Certiport / Credly (Oct 2026).',
    href: links.credly,
  },
  {
    title: 'Participant, Indonesian Vizz Idol 2025',
    detail: 'National Data Visualization Competition (Zenith Academy & PT Solusi Digital Kreasindo).',
  },
  { title: 'RevoU Fundamental Course in Software Engineering', detail: 'Feb 2026.' },
]

export const skills = [
  {
    title: 'Data Analytics & BI',
    context: 'Cleaning multi-source datasets, auditing metrics, and building executive dashboards.',
    pills: ['Tableau Desktop & Public', 'Power Query', 'SQL (MySQL)', 'Microsoft Excel', 'Data Auditing', 'Data Visualization'],
  },
  {
    title: 'Machine Learning & Python',
    context: 'Developing end-to-end preprocessing, predictive modeling, and interactive data apps.',
    pills: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'LightGBM', 'LSTM', 'Streamlit', 'Google Colab'],
  },
  {
    title: 'Software, App & Visual Craft',
    context: 'Building web and mobile interfaces, managing code workflows, and structuring clean layouts.',
    pills: ['Flutter & Dart', 'HTML & CSS', 'Git & GitHub', 'VS Code', 'Figma', 'Adobe Photoshop'],
  },
]
