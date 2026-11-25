import { projects } from '../data';
import type { Project } from '../data';
import mapmineImage from '../assets/Projects/mapmine.png';
import genkaiImage from '../assets/Projects/genkai.jpg';
import workikLogo from './logos/workik.png';
import mlsaLogo from './logos/mlsa.png';
import kiitLogo from './logos/kiit.jpg';

export type PortfolioProject = Pick<Project, 'id' | 'name' | 'desc' | 'thumbnail' | 'rows'> & {
  category: string;
  status: string;
  paragraph: string;
  specs: Project['specs'];
};

export const work: PortfolioProject[] = [
  {
    id: 'mapmine',
    name: 'MapMine',
    category: 'Mobile & Maps',
    status: 'Released',
    desc: 'An Android app that reveals the map as you explore in real life, with GPS tracking, exploration heatmaps, and saved places',
    paragraph: 'MapMine turns a walk into a way to uncover your map. GPS tracks where you travel, and a fog layer lifts over places you visit. An exploration heatmap shows where you spend time, and saved places let you return to spots you want to remember.',
    specs: [
      { label: 'Mobile app', value: 'React Native, Expo, TypeScript' },
      { label: 'Map rendering', value: 'MapLibre' },
      { label: 'Location', value: 'GPS tracking and exploration coverage' },
    ],
    thumbnail: mapmineImage,
    rows: [
      { key: 'live:', link: { href: 'https://mapminee.vercel.app/', label: 'Visit MapMine' } },
      { key: 'src:', link: { href: 'https://github.com/Gigglo/MapMine', label: 'View source' } },
    ],
  },
  ...projects.map((project) => project.id === 'kairos' ? {
    ...project,
    desc: 'A terminal-first workspace for real-time messaging, file sharing, and collaboration',
    paragraph: 'Kairos brings team chat and file sharing into the terminal. A TypeScript client connects to a Bun backend over WebSockets to exchange messages in real time. MongoDB holds workspace data, and Ed25519 keys are used for authentication.',
    specs: [
      { label: 'Runtime', value: 'TypeScript and Bun' },
      { label: 'Real-time transport', value: 'WebSockets' },
      { label: 'Data and identity', value: 'MongoDB and Ed25519' },
    ],
    rows: [
      { key: 'live:', link: { href: 'https://kairoscmd.vercel.app/', label: 'Visit project' } },
      ...project.rows,
    ],
  } : project),
  {
    id: 'genkai',
    name: 'Genkai',
    category: 'Developer Tools',
    status: 'Open source',
    desc: 'A C++ benchmarking CLI for measuring execution time, peak memory, and HTTP performance and detecting regressions',
    paragraph: 'Genkai runs commands and measures how much time and memory they use. Its load-testing mode sends concurrent HTTP requests and reports throughput and latency percentiles. It saves results as JSON so you can compare runs and flag regressions against configurable thresholds.',
    specs: [
      { label: 'CLI', value: 'C++17 and POSIX process APIs' },
      { label: 'HTTP load tests', value: 'Multithreaded libcurl' },
      { label: 'Reports', value: 'JSON benchmarks and regression comparisons' },
    ],
    thumbnail: genkaiImage,
    rows: [
      { key: 'live:', link: { href: 'https://genkai-alpha.vercel.app/', label: 'Visit project' } },
      { key: 'src:', link: { href: 'https://github.com/cynicalmindset/Genkai', label: 'View source' } },
    ],
  },
];

export const experience = [
  {
    company: 'Workik',
    logo: workikLogo,
    role: 'Software Developer Intern',
    period: 'Apr 2026 – Oct 2026',
    description: 'Built production pages from design handoff through deployment and improved frontend performance through caching and API optimization.',
  },
  {
    company: 'Microsoft Learn Student Ambassadors, KIIT',
    logo: mlsaLogo,
    role: 'Android Developer',
    period: 'Oct 2024 – Oct 2025',
    description: 'Built a React Native and Supabase app for a student developer community with authentication and live data updates.',
  },
];

export const education = {
  company: 'Kalinga Institute of Industrial Technology',
  logo: kiitLogo,
  role: 'B.Tech, Computer Science & Engineering (AI & ML)',
  period: '2024 – 2028',
  description: 'Coursework includes algorithms, operating systems, computer networks, and database systems.',
};
