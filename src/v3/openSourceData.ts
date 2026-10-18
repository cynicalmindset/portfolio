export interface OpenSourceOrg {
  id: string;
  name: string;
  handle: string;
  avatarText: string;
  badgeColor: string;
  contributions: string;
  url: string;
  description: string;
}

export interface OpenSourceActivity {
  id: string;
  type: 'pr_merged' | 'pr_raised' | 'issue_created';
  repo: string;
  repoUrl: string;
  number: number;
  title: string;
  url: string;
  date: string;
  branch?: string;
  summary: string;
  diffSnippet?: string;
  stats?: string;
  likes: number;
}

export const OPEN_SOURCE_ORGS: OpenSourceOrg[] = [
  {
    id: 'verilator',
    name: 'Verilator',
    handle: 'verilator/verilator',
    avatarText: 'V',
    badgeColor: '#0284c7',
    contributions: '4 PRs, 1 Issue (C++ IEEE-1800 parser, CMake, Windows regression)',
    url: 'https://github.com/verilator/verilator',
    description: 'Fast open-source SystemVerilog/Verilog compiler and hardware simulation framework.'
  },
  {
    id: 'circuitverse',
    name: 'CircuitVerse',
    handle: 'CircuitVerse',
    avatarText: 'CV',
    badgeColor: '#ea580c',
    contributions: '5 PRs, 2 Issues (Vue.js simulator canvas, multiplexer wire preservation, mobile app)',
    url: 'https://github.com/CircuitVerse',
    description: 'Collaborative open-source digital logic simulator platform used globally for computer architecture education.'
  },
  {
    id: 'beekeeper',
    name: 'Beekeeper Studio',
    handle: 'beekeeper-studio',
    avatarText: 'BK',
    badgeColor: '#ca8a04',
    contributions: '4 PRs (Auto SSH tunnel activation, AppImage auto-updater launcher, docs audit)',
    url: 'https://github.com/beekeeper-studio/beekeeper-studio',
    description: 'Open-source SQL editor and database management tooling for MySQL, Postgres, SQLite, and SQL Server.'
  },
  {
    id: 'godot',
    name: 'Godot Engine',
    handle: 'godotengine',
    avatarText: 'GD',
    badgeColor: '#2563eb',
    contributions: '2 PRs (Responsive layout accordion, local development setup and contribution guidelines)',
    url: 'https://github.com/godotengine',
    description: 'Free, all-in-one, cross-platform 2D and 3D open-source game engine.'
  },
  {
    id: 'system-design',
    name: 'System Design',
    handle: 'donnemartin',
    avatarText: 'SD',
    badgeColor: '#059669',
    contributions: '3 PRs, 3 Issues (MapReduce generator exhaustion fix, Python 3 sys.maxsize, parking lot OOP)',
    url: 'https://github.com/donnemartin/system-design-primer',
    description: 'The landmark open-source reference guide for large-scale distributed systems design.'
  },
  {
    id: 'rocket-chat',
    name: 'Rocket.Chat',
    handle: 'RocketChat',
    avatarText: 'RC',
    badgeColor: '#dc2626',
    contributions: '1 PR, 1 Issue (React Native synchronous user preference storage optimization)',
    url: 'https://github.com/RocketChat/Rocket.Chat.ReactNative',
    description: 'Extensible open-source enterprise team communication and chat platform.'
  },
  {
    id: 'kairos',
    name: 'Kairos',
    handle: 'cynicalmindset/Kairos',
    avatarText: 'KR',
    badgeColor: '#7c3aed',
    contributions: 'Core Creator (CLI TUI, Realtime CPU & Thread monitor, automated CI/CD)',
    url: 'https://github.com/cynicalmindset/Kairos',
    description: 'Terminal-based developer collaboration environment with live system load telemetry.'
  },
  {
    id: 'grid',
    name: 'Grid 3D',
    handle: 'cynicalmindset/Grid',
    avatarText: 'GD',
    badgeColor: '#0d9488',
    contributions: 'Creator & Maintainer (3D Procedural metropolis, Rapier physics, Three.js)',
    url: 'https://github.com/cynicalmindset/Grid',
    description: 'Algorithmic 3D cyberspace rendering GitHub developers as procedural skyscrapers.'
  }
];

export const OPEN_SOURCE_ACTIVITIES: OpenSourceActivity[] = [
  {
    id: 'act-1',
    type: 'pr_merged',
    repo: 'verilator/verilator',
    repoUrl: 'https://github.com/verilator/verilator',
    number: 8730,
    title: 'Fix string.atoreal() ignoring embedded underscores',
    url: 'https://github.com/verilator/verilator/pull/8730',
    date: 'OCT 2026',
    branch: 'verilator:master \u2190 cynicalmindset:fix-atoreal-underscores',
    summary: 'Fixed string.atoreal() parser in V3Number to correctly parse floating-point strings containing embedded underscores per IEEE 1800-2023 SystemVerilog standards.',
    diffSnippet: '@@ -124,4 +124,6 @@ double V3Number::toReal() const {\n-  if (c == \'_\') continue; // was improperly skipped\n+  if (c == \'_\') { has_underscore = true; continue; }',
    stats: '+18 -4 lines \u2022 3 files',
    likes: 42
  },
  {
    id: 'act-2',
    type: 'pr_merged',
    repo: 'CircuitVerse/cv-frontend-vue',
    repoUrl: 'https://github.com/CircuitVerse/cv-frontend-vue',
    number: 1365,
    title: 'fix(vuesim): preserve connected wires when resizing splitters/multiplexers',
    url: 'https://github.com/CircuitVerse/cv-frontend-vue/pull/1365',
    date: 'OCT 2026',
    branch: 'CircuitVerse:main \u2190 cynicalmindset:fix-wire-preservation',
    summary: 'Prevented wire disconnection during dynamic multiplexer and splitter pin resizing in the interactive digital circuit simulator canvas.',
    diffSnippet: '@@ -88,3 +88,5 @@ export function resizeComponent(comp, newBits) {\n-  comp.nodes.forEach(n => n.disconnectAll());\n+  const savedConnections = comp.backupWireLinks();\n+  comp.rebindPreservedLinks(savedConnections);',
    stats: '+34 -11 lines \u2022 2 files',
    likes: 38
  },
  {
    id: 'act-3',
    type: 'issue_created',
    repo: 'CircuitVerse/cv-frontend-vue',
    repoUrl: 'https://github.com/CircuitVerse/cv-frontend-vue',
    number: 1364,
    title: 'Bug: Changing TTY rows or columns deletes all connected circuit wires',
    url: 'https://github.com/CircuitVerse/cv-frontend-vue/issues/1364',
    date: 'OCT 2026',
    summary: 'Identified and documented circuit state regression where updating terminal display dimensions caused cascade wire node dereferencing and loss of canvas schematics.',
    diffSnippet: '[REPRODUCTION TESTCASE]\n1. Place TTY component onto canvas and connect 8-bit bus.\n2. Increase row count from 4 to 8 in property inspector.\n3. Expected: Output wires stay intact.\n4. Actual: All 8 connected bus lines vanish instantly.',
    stats: 'Confirmed by maintainers \u2022 4 comments',
    likes: 29
  },
  {
    id: 'act-4',
    type: 'pr_raised',
    repo: 'beekeeper-studio/beekeeper-studio',
    repoUrl: 'https://github.com/beekeeper-studio/beekeeper-studio',
    number: 4575,
    title: 'fix: Auto-enable SSH tunnel when SSH details are entered',
    url: 'https://github.com/beekeeper-studio/beekeeper-studio/pull/4575',
    date: 'OCT 2026',
    branch: 'beekeeper-studio:master \u2190 cynicalmindset:auto-enable-ssh',
    summary: 'Improves developer UX by automatically activating the SSH tunnel toggle whenever host or port credentials are input into connection configuration.',
    diffSnippet: '@@ -45,2 +45,5 @@ function onSshInputChange(field, val) {\n+  if (val.trim() && !this.useSshTunnel) {\n+    this.useSshTunnel = true;\n+  }',
    stats: '+12 -2 lines \u2022 1 file',
    likes: 31
  },
  {
    id: 'act-5',
    type: 'pr_merged',
    repo: 'verilator/verilator',
    repoUrl: 'https://github.com/verilator/verilator',
    number: 8571,
    title: 'CMake: Fix inverted WIN_FLEX_BISON check order',
    url: 'https://github.com/verilator/verilator/pull/8571',
    date: 'OCT 2026',
    branch: 'verilator:master \u2190 cynicalmindset:fix-bison-order',
    summary: 'Resolved critical CMake build failure on Windows when configuring WinFlexBison parser generators, preventing compiler build script abortion.',
    diffSnippet: '@@ -210,4 +210,4 @@ if (WIN32)\n-  find_package(BISON REQUIRED)\n-  find_package(WinFlexBison)\n+  find_package(WinFlexBison REQUIRED)',
    stats: '+6 -6 lines \u2022 1 file',
    likes: 55
  },
  {
    id: 'act-6',
    type: 'pr_merged',
    repo: 'donnemartin/system-design-primer',
    repoUrl: 'https://github.com/donnemartin/system-design-primer',
    number: 1408,
    title: 'Fix generator exhaustion in SpendingByCategory reducer',
    url: 'https://github.com/donnemartin/system-design-primer/pull/1408',
    date: 'OCT 2026',
    branch: 'donnemartin:master \u2190 cynicalmindset:fix-generator-exhaustion',
    summary: 'Fixed generator exhaustion error in MapReduce spending calculations where an exhausted iterator was passed into secondary aggregation pass.',
    diffSnippet: '@@ -64,2 +64,3 @@ def spending_by_category_reducer(records):\n-  values = (r.amount for r in records)\n+  values = list(r.amount for r in records)\n+  return sum(values), max(values)',
    stats: '+5 -2 lines \u2022 1 file',
    likes: 64
  },
  {
    id: 'act-7',
    type: 'pr_merged',
    repo: 'cynicalmindset/Kairos',
    repoUrl: 'https://github.com/cynicalmindset/Kairos',
    number: 37,
    title: 'cicd: automated build verification pipeline & thread scheduler',
    url: 'https://github.com/cynicalmindset/Kairos/pull/37',
    date: 'OCT 2026',
    branch: 'cynicalmindset:main \u2190 cynicalmindset:cicd-pipeline',
    summary: 'Integrated multi-platform GitHub Actions matrix for Linux, macOS, and Windows compilation with real-time process thread monitor benchmarking.',
    diffSnippet: '@@ -1,6 +1,8 @@\n+name: Rust CI & Thread Matrix\n+on: [push, pull_request]\n+jobs:\n+  test:\n+    runs-on: ${{ matrix.os }}',
    stats: '+82 -14 lines \u2022 4 files',
    likes: 47
  },
  {
    id: 'act-8',
    type: 'pr_raised',
    repo: 'RocketChat/Rocket.Chat.ReactNative',
    repoUrl: 'https://github.com/RocketChat/Rocket.Chat.ReactNative',
    number: 7738,
    title: 'chore: remove redundant await on synchronous userPreferences call',
    url: 'https://github.com/RocketChat/Rocket.Chat.ReactNative/pull/7738',
    date: 'OCT 2026',
    branch: 'RocketChat:develop \u2190 cynicalmindset:cleanup-async',
    summary: 'Eliminated unnecessary event-loop queuing on synchronous MMKV storage access in the React Native mobile client.',
    diffSnippet: '@@ -14,2 +14,2 @@ function getUserSetting(key) {\n-  const res = await UserPreferences.getString(key);\n+  const res = UserPreferences.getString(key);',
    stats: '+3 -5 lines \u2022 1 file',
    likes: 22
  },
  {
    id: 'act-9',
    type: 'issue_created',
    repo: 'cynicalmindset/Kairos',
    repoUrl: 'https://github.com/cynicalmindset/Kairos',
    number: 34,
    title: 'feat: add CPU & memory monitoring realtime with /load command',
    url: 'https://github.com/cynicalmindset/Kairos/issues/34',
    date: 'OCT 2026',
    summary: 'Designed system telemetry polling using sysinfo crate to stream live per-core CPU and memory consumption directly into the TUI chat window.',
    diffSnippet: '[FEATURE SPECIFICATION]\n- Add /load command to trigger live telemetry widget\n- Sample CPU per-core utilization every 1000ms\n- Display retro progress bar with color-coded warning thresholds',
    stats: 'Implemented in PR #36 \u2022 Closed as completed',
    likes: 33
  }
];
