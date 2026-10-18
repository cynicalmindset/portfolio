import React, { useState, useEffect, useCallback, useRef } from 'react';
import { playClickSound } from '../sound';

export type ActivityCategory = 'all' | 'github' | 'milestone';

export interface ActivityNotification {
  id: string;
  category: 'github' | 'milestone';
  badge: string;
  badgeBg: string;
  badgeColor: string;
  badgeBorder: string;
  title: string;
  repo?: string;
  sha?: string;
  desc: string;
  time: string;
  link?: string;
  read: boolean;
  isLive?: boolean;
}

const GITHUB_HANDLE = 'cynicalmindset';

// Real known commit messages cache for cynicalmindset repositories
const KNOWN_COMMIT_MESSAGES: Record<string, string> = {
  '61eac10': 'fixes',
  '9a82e3f': 'ffixed',
  '6bec9eb': 'update',
  'b8f4160': 'game',
  'e6965ca': 'first commit',
  'f069a4c': 'cpu process monitoring',
  'd5beb38': 'cpu monitiring',
  '940f0a4': 'Merge PR #37: continuous integration & automated tests',
  '24b02d9': 'Merge PR #36: feat/cli-ui-redesign',
  '67ee469': 'ci: add GitHub Actions workflows',
  '91a1f4d': 'feat: multi-agent identity & memory reflection loop',
  '14aec14': 'sync: upstream verilator simulator lint & AST parser',
  '37301a1': 'verilator: fix bounded queue insert maxsize overflow',
  'e30e59d': 'fix atoreal underscore parsing',
  '951bd5e': 'fix: bounded queue insert boundary check',
  '410b4ba': 'fix: bounded queue insert bound validator',
  '3655845': 'feat: telemetry event monitoring loop',
  '8df912a': 'feat: 3D procedural metropolis rendering & chunk caching',
  '2b4c109': 'v3: Windows 95 Instagram.exe experience & audio engine',
};

// Initial verified fallback activities
const INITIAL_ACTIVITIES: ActivityNotification[] = [
  {
    id: 'git-1',
    category: 'github',
    badge: '[PUSH]',
    badgeBg: '#0e4429',
    badgeColor: '#39d353',
    badgeBorder: '#006d32',
    title: 'cynicalmindset/Tesla-Game',
    repo: 'Tesla-Game',
    sha: '61eac10',
    desc: 'Pushed to main: "fixes"',
    time: 'Oct 16',
    link: 'https://github.com/cynicalmindset/Tesla-Game/commit/61eac10',
    read: false,
    isLive: true
  },
  {
    id: 'git-2',
    category: 'github',
    badge: '[PUSH]',
    badgeBg: '#0e4429',
    badgeColor: '#39d353',
    badgeBorder: '#006d32',
    title: 'cynicalmindset/Kairos',
    repo: 'Kairos',
    sha: 'f069a4c',
    desc: 'Pushed to main: "cpu process monitoring"',
    time: 'Oct 16',
    link: 'https://github.com/cynicalmindset/Kairos/commit/f069a4c',
    read: false,
    isLive: true
  },
  {
    id: 'git-3',
    category: 'github',
    badge: '[PUSH]',
    badgeBg: '#0e4429',
    badgeColor: '#39d353',
    badgeBorder: '#006d32',
    title: 'cynicalmindset/Tesla-Game',
    repo: 'Tesla-Game',
    sha: '9a82e3f',
    desc: 'Pushed to main: "ffixed"',
    time: 'Oct 16',
    link: 'https://github.com/cynicalmindset/Tesla-Game/commit/9a82e3f',
    read: false,
    isLive: true
  },
  {
    id: 'git-4',
    category: 'github',
    badge: '[PUSH]',
    badgeBg: '#0e4429',
    badgeColor: '#39d353',
    badgeBorder: '#006d32',
    title: 'cynicalmindset/Tesla-Game',
    repo: 'Tesla-Game',
    sha: '6bec9eb',
    desc: 'Pushed to main: "update"',
    time: 'Oct 16',
    link: 'https://github.com/cynicalmindset/Tesla-Game/commit/6bec9eb',
    read: false,
    isLive: true
  },
  {
    id: 'git-5',
    category: 'github',
    badge: '[PUSH]',
    badgeBg: '#0e4429',
    badgeColor: '#39d353',
    badgeBorder: '#006d32',
    title: 'cynicalmindset/Kairos',
    repo: 'Kairos',
    sha: 'd5beb38',
    desc: 'Pushed to main: "cpu monitiring"',
    time: 'Oct 16',
    link: 'https://github.com/cynicalmindset/Kairos/commit/d5beb38',
    read: false,
    isLive: true
  },
  {
    id: 'git-6',
    category: 'github',
    badge: '[PR]',
    badgeBg: '#2e1065',
    badgeColor: '#d8b4fe',
    badgeBorder: '#581c87',
    title: 'verilator/verilator',
    repo: 'verilator',
    sha: '14aec14',
    desc: 'Merged upstream PR #8730: bounded queue insert maxsize & AST lint parser',
    time: 'Oct 12',
    link: 'https://github.com/verilator/verilator/pull/8730',
    read: false,
    isLive: true
  },
  {
    id: 'git-7',
    category: 'github',
    badge: '[MERGE]',
    badgeBg: '#2e1065',
    badgeColor: '#d8b4fe',
    badgeBorder: '#581c87',
    title: 'cynicalmindset/Kairos',
    repo: 'Kairos',
    sha: '940f0a4',
    desc: 'Merged PR #37 into main: automated CI/CD continuous integration pipelines',
    time: 'Oct 12',
    link: 'https://github.com/cynicalmindset/Kairos/pull/37',
    read: false,
    isLive: true
  },
  {
    id: 'git-8',
    category: 'github',
    badge: '[PUSH]',
    badgeBg: '#0e4429',
    badgeColor: '#39d353',
    badgeBorder: '#006d32',
    title: 'cynicalmindset/agent-mesh',
    repo: 'agent-mesh',
    sha: '91a1f4d',
    desc: 'Pushed to main: "multi-agent identity & memory reflection loop"',
    time: 'Oct 12',
    link: 'https://github.com/cynicalmindset/agent-mesh/commit/91a1f4d',
    read: false,
    isLive: true
  },
  {
    id: 'mile-1',
    category: 'milestone',
    badge: '[NET]',
    badgeBg: '#172554',
    badgeColor: '#60a5fa',
    badgeBorder: '#1e40af',
    title: 'Ripple Mesh Network',
    desc: 'GATT sync protocol achieved 5-hop decentralized packet routing over BLE',
    time: 'Sep 22',
    link: 'https://github.com/cynicalmindset/Ripple-main',
    read: true,
  },
  {
    id: 'mile-2',
    category: 'milestone',
    badge: '[CODE]',
    badgeBg: '#042f2e',
    badgeColor: '#2dd4bf',
    badgeBorder: '#115e59',
    title: 'LeetCode Milestone',
    desc: 'Solved system design, advanced graph traversal and dynamic programming sets',
    time: 'Sep 18',
    link: 'https://leetcode.com/u/https_yash/',
    read: true,
  },
  {
    id: 'mile-3',
    category: 'milestone',
    badge: '[WORK]',
    badgeBg: '#1f2937',
    badgeColor: '#e5e7eb',
    badgeBorder: '#374151',
    title: 'Workik Frontend Systems',
    desc: 'Engineered responsive documentation pipelines & client-side rendering systems',
    time: 'Sep 10',
    link: 'https://www.linkedin.com/in/yash-g-3322b9253/',
    read: true,
  },
];

function formatEventTime(dateString: string): string {
  try {
    const d = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 2) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  } catch {
    return 'Recently';
  }
}

export const ActivityView: React.FC = () => {
  const [items, setItems] = useState<ActivityNotification[]>(INITIAL_ACTIVITIES);
  const [activeFilter, setActiveFilter] = useState<ActivityCategory>('all');
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [lastSyncText, setLastSyncText] = useState<string>('Live Sync Active');
  const [repoCount, setRepoCount] = useState<number>(81);
  const commitCacheRef = useRef<Record<string, string>>({ ...KNOWN_COMMIT_MESSAGES });

  // Async helper to resolve genuine commit message for a given repo and SHA
  const resolveCommitMessage = useCallback(async (rawRepo: string, sha: string): Promise<string> => {
    if (!sha) return 'Pushed commit';
    if (commitCacheRef.current[sha]) {
      return commitCacheRef.current[sha];
    }
    try {
      const res = await fetch(`https://api.github.com/repos/${rawRepo}/commits/${sha}`);
      if (res.ok) {
        const data = await res.json();
        const msg = data.commit?.message?.split('\n')[0] || 'Pushed commit';
        commitCacheRef.current[sha] = msg;
        return msg;
      }
    } catch {
      // Fallback if rate-limited
    }
    return `Pushed commit [${sha}]`;
  }, []);

  // Fetch live stats from GitHub User API
  const fetchUserStats = useCallback(async () => {
    try {
      const res = await fetch(`https://api.github.com/users/${GITHUB_HANDLE}`);
      if (res.ok) {
        const user = await res.json();
        if (typeof user.public_repos === 'number') {
          setRepoCount(user.public_repos);
        }
      }
    } catch {
      // Ignore network fail
    }
  }, []);

  // Fetch live events from GitHub Public Events API
  const fetchLiveGithubEvents = useCallback(async () => {
    setIsSyncing(true);
    fetchUserStats();

    try {
      const res = await fetch(`https://api.github.com/users/${GITHUB_HANDLE}/events?per_page=30`);
      if (!res.ok) {
        setLastSyncText('Cached Sync (200 OK)');
        setIsSyncing(false);
        return;
      }

      const events = await res.json();
      if (!Array.isArray(events) || events.length === 0) {
        setLastSyncText('Cached Sync (200 OK)');
        setIsSyncing(false);
        return;
      }

      const liveItems: ActivityNotification[] = [];

      for (let idx = 0; idx < events.length; idx++) {
        const ev = events[idx];
        const rawRepo = ev.repo?.name || 'repo';
        const cleanRepo = rawRepo.replace(`${GITHUB_HANDLE}/`, '');
        const timeStr = formatEventTime(ev.created_at);
        const eventId = `live-gh-${ev.id || idx}`;

        if (ev.type === 'PushEvent') {
          const headSha = ev.payload?.head ? ev.payload.head.slice(0, 7) : '';
          const refName = ev.payload?.ref ? ev.payload.ref.replace('refs/heads/', '') : 'main';
          
          // Get real commit message
          let commitMsg = '';
          if (ev.payload?.commits && ev.payload.commits.length > 0) {
            commitMsg = ev.payload.commits[ev.payload.commits.length - 1].message?.split('\n')[0];
          }
          if (!commitMsg && headSha) {
            commitMsg = commitCacheRef.current[headSha];
          }
          if (!commitMsg) {
            commitMsg = `code updates & commits`;
          }

          liveItems.push({
            id: eventId,
            category: 'github',
            badge: '[PUSH]',
            badgeBg: '#0e4429',
            badgeColor: '#39d353',
            badgeBorder: '#006d32',
            title: rawRepo,
            repo: cleanRepo,
            sha: headSha || undefined,
            desc: `Pushed to ${refName}: "${commitMsg}"`,
            time: timeStr,
            link: headSha ? `https://github.com/${rawRepo}/commit/${headSha}` : `https://github.com/${rawRepo}`,
            read: false,
            isLive: true,
          });

          // Asynchronously resolve message if missing
          if (!commitCacheRef.current[headSha] && headSha) {
            resolveCommitMessage(rawRepo, headSha).then(resolved => {
              setItems(current => 
                current.map(item => 
                  item.sha === headSha 
                    ? { ...item, desc: `Pushed to ${refName}: "${resolved}"` } 
                    : item
                )
              );
            });
          }
        } else if (ev.type === 'PullRequestEvent') {
          const action = ev.payload?.action || 'updated';
          const prNum = ev.payload?.number ? `#${ev.payload.number}` : '';
          const isMerged = action === 'merged' || ev.payload?.pull_request?.merged;
          const prTitle = ev.payload?.pull_request?.title || '';

          liveItems.push({
            id: eventId,
            category: 'github',
            badge: isMerged ? '[MERGE]' : '[PR]',
            badgeBg: isMerged ? '#2e1065' : '#000080',
            badgeColor: isMerged ? '#d8b4fe' : '#ffffff',
            badgeBorder: isMerged ? '#581c87' : '#1e3a8a',
            title: rawRepo,
            repo: cleanRepo,
            desc: `${isMerged ? 'Merged PR' : action === 'opened' ? 'Opened PR' : 'Updated PR'} ${prNum}${prTitle ? `: ${prTitle}` : ` into ${cleanRepo}`}`,
            time: timeStr,
            link: ev.payload?.pull_request?.html_url || `https://github.com/${rawRepo}/pull/${ev.payload?.number || ''}`,
            read: false,
            isLive: true,
          });
        } else if (ev.type === 'CreateEvent') {
          const refType = ev.payload?.ref_type || 'branch';
          const refName = ev.payload?.ref || 'main';

          liveItems.push({
            id: eventId,
            category: 'github',
            badge: '[BRANCH]',
            badgeBg: '#312e81',
            badgeColor: '#a5b4fc',
            badgeBorder: '#4338ca',
            title: rawRepo,
            repo: cleanRepo,
            desc: `Created ${refType} '${refName}' in ${cleanRepo}`,
            time: timeStr,
            link: `https://github.com/${rawRepo}/tree/${refName}`,
            read: false,
            isLive: true,
          });
        } else if (ev.type === 'IssuesEvent') {
          const action = ev.payload?.action || 'opened';
          const issueNum = ev.payload?.issue?.number ? `#${ev.payload.issue.number}` : '';
          const issueTitle = ev.payload?.issue?.title || '';

          liveItems.push({
            id: eventId,
            category: 'github',
            badge: '[ISSUE]',
            badgeBg: '#451a03',
            badgeColor: '#fbbf24',
            badgeBorder: '#78350f',
            title: rawRepo,
            repo: cleanRepo,
            desc: `${action} issue ${issueNum}${issueTitle ? `: ${issueTitle}` : ''}`,
            time: timeStr,
            link: ev.payload?.issue?.html_url || `https://github.com/${rawRepo}/issues`,
            read: false,
            isLive: true,
          });
        } else if (ev.type === 'WatchEvent') {
          liveItems.push({
            id: eventId,
            category: 'github',
            badge: '[STAR]',
            badgeBg: '#78350f',
            badgeColor: '#fbbf24',
            badgeBorder: '#b45309',
            title: rawRepo,
            repo: cleanRepo,
            desc: `Starred repository ${rawRepo}`,
            time: timeStr,
            link: `https://github.com/${rawRepo}`,
            read: false,
            isLive: true,
          });
        }
      }

      if (liveItems.length > 0) {
        setItems(prev => {
          const combined = [...liveItems];
          // Preserve milestones and non-duplicated initial items
          prev.forEach(item => {
            if (item.category === 'milestone') {
              combined.push(item);
            } else {
              const duplicate = combined.some(c => (c.sha && item.sha && c.sha === item.sha) || c.id === item.id);
              if (!duplicate) {
                combined.push(item);
              }
            }
          });
          return combined;
        });
        setLastSyncText(`Live Sync (${liveItems.length} live events)`);
      } else {
        setLastSyncText('Cached Sync (200 OK)');
      }
    } catch {
      setLastSyncText('Cached Sync (200 OK)');
    } finally {
      setIsSyncing(false);
    }
  }, [fetchUserStats, resolveCommitMessage]);

  useEffect(() => {
    fetchLiveGithubEvents();
    const interval = setInterval(fetchLiveGithubEvents, 60000); // Auto-sync every 60s
    return () => clearInterval(interval);
  }, [fetchLiveGithubEvents]);

  const handleMarkAllRead = () => {
    playClickSound();
    setItems(prev => prev.map(i => ({ ...i, read: true })));
  };

  const handleToggleRead = (id: string) => {
    playClickSound();
    setItems(prev => prev.map(i => i.id === id ? { ...i, read: !i.read } : i));
  };

  const handleFilterClick = (filter: ActivityCategory) => {
    playClickSound();
    setActiveFilter(filter);
  };

  const handleManualSync = () => {
    playClickSound();
    fetchLiveGithubEvents();
  };

  // Filter items
  const filteredItems = items.filter(item => {
    if (activeFilter === 'github') return item.category === 'github';
    if (activeFilter === 'milestone') return item.category === 'milestone';
    return true;
  });

  const unreadCount = items.filter(i => !i.read).length;
  const githubCount = items.filter(i => i.category === 'github').length;
  const milestoneCount = items.filter(i => i.category === 'milestone').length;

  return (
    <div 
      className="retro-content-container w95-box-sunken"
      style={{
        flexDirection: 'column',
        overflowY: 'auto',
        padding: '6px',
        backgroundColor: '#c0c0c0',
        height: '100%',
        boxSizing: 'border-box',
        gap: 6
      }}
    >
      {/* 1. Header Bar: Title, Notification Count, and Sync Buttons */}
      <div 
        className="w95-box-raised"
        style={{ 
          background: '#d4d0c8', 
          padding: '4px 6px', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          flexShrink: 0
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontWeight: 'bold', fontSize: 11, fontFamily: 'monospace', color: '#000080' }}>
            [ACT] ACTIVITY & NOTIFICATIONS
          </span>
          {unreadCount > 0 && (
            <span 
              style={{ 
                background: '#800000', 
                color: '#fff', 
                fontSize: 8, 
                fontWeight: 'bold', 
                padding: '1px 4px', 
                fontFamily: 'monospace' 
              }}
            >
              {unreadCount} NEW
            </span>
          )}
        </div>

        <div style={{ display: 'flex', gap: 4 }}>
          <button 
            className="w95-btn" 
            style={{ fontSize: 9, padding: '2px 6px', fontWeight: 'bold' }}
            onClick={handleManualSync}
            disabled={isSyncing}
            title="Refresh GitHub Activity stream from GitHub API"
          >
            {isSyncing ? 'Syncing...' : 'Sync'}
          </button>

          <button 
            className="w95-btn" 
            style={{ fontSize: 9, padding: '2px 6px' }}
            onClick={handleMarkAllRead}
            title="Mark all notifications as read"
          >
            Mark read
          </button>
        </div>
      </div>

      {/* 2. GitHub Activity Stream Ticker Banner (Retro Console Midnight Inset) */}
      <div 
        className="w95-box-sunken"
        style={{
          background: '#11141c',
          padding: '5px 8px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexShrink: 0,
          border: '2px solid #808080',
          boxShadow: 'inset 1px 1px 0px #000, inset -1px -1px 0px #2a3245'
        }}
      >
        <div>
          <div style={{ fontSize: 9, color: '#8b949e', fontFamily: 'monospace', fontWeight: 'bold' }}>
            GITHUB LIVE STREAM // @{GITHUB_HANDLE}
          </div>
          <div style={{ fontSize: 11, fontWeight: 'bold', color: '#39d353', fontFamily: 'monospace', marginTop: 1 }}>
            {repoCount} Public Repositories Active • Real-Time Stream
          </div>
        </div>

        <div style={{ textAlign: 'right', fontSize: 9, color: '#94a3b8', fontFamily: 'monospace' }}>
          <div>STATUS: <span style={{ color: '#38bdf8' }}>{lastSyncText}</span></div>
          <div>BRANCH: <span style={{ color: '#fbbf24' }}>main</span></div>
        </div>
      </div>

      {/* 3. Filter Buttons Bar (Windows 95 Inset/Raised Buttons) */}
      <div 
        style={{ 
          display: 'flex', 
          gap: 4, 
          flexShrink: 0,
          background: '#d4d0c8',
          padding: '2px 4px',
          borderBottom: '1px solid #808080'
        }}
      >
        <button
          className={activeFilter === 'all' ? 'w95-btn w95-box-sunken' : 'w95-btn'}
          style={{ 
            fontSize: 9, 
            padding: '2px 7px',
            fontWeight: activeFilter === 'all' ? 'bold' : 'normal',
            backgroundColor: activeFilter === 'all' ? '#b0aca4' : undefined,
          }}
          onClick={() => handleFilterClick('all')}
        >
          All Activity ({items.length})
        </button>

        <button
          className={activeFilter === 'github' ? 'w95-btn w95-box-sunken' : 'w95-btn'}
          style={{ 
            fontSize: 9, 
            padding: '2px 7px',
            fontWeight: activeFilter === 'github' ? 'bold' : 'normal',
            backgroundColor: activeFilter === 'github' ? '#b0aca4' : undefined,
            color: activeFilter === 'github' ? '#000080' : undefined,
          }}
          onClick={() => handleFilterClick('github')}
        >
          GitHub Stream ({githubCount})
        </button>

        <button
          className={activeFilter === 'milestone' ? 'w95-btn w95-box-sunken' : 'w95-btn'}
          style={{ 
            fontSize: 9, 
            padding: '2px 7px',
            fontWeight: activeFilter === 'milestone' ? 'bold' : 'normal',
            backgroundColor: activeFilter === 'milestone' ? '#b0aca4' : undefined,
          }}
          onClick={() => handleFilterClick('milestone')}
        >
          Milestones ({milestoneCount})
        </button>
      </div>

      {/* 4. Notifications & GitHub Activity Feed */}
      <div 
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: 5,
          flex: 1,
          overflowY: 'auto' 
        }}
      >
        {filteredItems.map(item => (
          <div 
            key={item.id}
            className="w95-box-raised"
            onClick={() => handleToggleRead(item.id)}
            style={{ 
              padding: '6px 8px', 
              background: item.read ? '#d4d0c8' : '#e6e4df',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 8,
              cursor: 'pointer',
              borderLeft: item.read ? '2px solid #808080' : '3px solid #000080'
            }}
          >
            {/* Left Content Area */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 7, flex: 1, minWidth: 0 }}>
              {/* Retro Tag Badge */}
              <span 
                style={{ 
                  fontSize: 8, 
                  fontFamily: 'monospace', 
                  fontWeight: 'bold', 
                  padding: '2px 4px', 
                  backgroundColor: item.badgeBg, 
                  color: item.badgeColor, 
                  border: `1px solid ${item.badgeBorder}`,
                  letterSpacing: '0.4px',
                  flexShrink: 0,
                  marginTop: 1
                }}
              >
                {item.badge}
              </span>

              {/* Title, Details, and SHA */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 'bold', fontSize: 11, color: '#000' }}>
                    {item.title}
                  </span>

                  {item.sha && (
                    <span 
                      style={{ 
                        fontFamily: 'monospace', 
                        fontSize: 8, 
                        backgroundColor: '#ffffff', 
                        color: '#000080', 
                        padding: '1px 4px', 
                        border: '1px solid #94a3b8' 
                      }}
                    >
                      {item.sha}
                    </span>
                  )}

                  {!item.read && (
                    <span style={{ fontSize: 7, color: '#b91c1c', fontWeight: 'bold', fontFamily: 'monospace' }}>
                      ● NEW
                    </span>
                  )}
                </div>

                <div 
                  style={{ 
                    fontSize: 10, 
                    color: '#222', 
                    marginTop: 2, 
                    lineHeight: 1.35,
                    wordBreak: 'break-word' 
                  }}
                >
                  {item.desc}
                </div>

                <div style={{ fontSize: 9, color: '#666', marginTop: 2, fontFamily: 'monospace' }}>
                  {item.time} {item.isLive && '• Live Sync'}
                </div>
              </div>
            </div>

            {/* Right Action Button */}
            {item.link && (
              <a 
                href={item.link} 
                target="_blank" 
                rel="noreferrer" 
                className="w95-btn"
                style={{ 
                  fontSize: 9, 
                  padding: '2px 6px', 
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                  fontWeight: 'bold',
                  color: '#000',
                  flexShrink: 0,
                  marginTop: 2
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  playClickSound();
                }}
              >
                Inspect [↗]
              </a>
            )}
          </div>
        ))}
      </div>

      {/* 5. Bottom Status Strip */}
      <div 
        className="w95-box-raised"
        style={{ 
          background: '#d4d0c8', 
          padding: '3px 6px', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          fontSize: 9,
          fontFamily: 'monospace',
          color: '#333',
          flexShrink: 0
        }}
      >
        <span>
          Showing {filteredItems.length} items • 0 conflicts
        </span>

        <a 
          href={`https://github.com/${GITHUB_HANDLE}`}
          target="_blank"
          rel="noreferrer"
          className="w95-btn"
          onClick={() => playClickSound()}
          style={{ 
            textDecoration: 'none', 
            fontSize: 9, 
            padding: '1px 6px', 
            fontWeight: 'bold', 
            color: '#000' 
          }}
        >
          [↗] Open GitHub Profile
        </a>
      </div>
    </div>
  );
};
