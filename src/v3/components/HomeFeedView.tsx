import React, { useState } from 'react';
import { 
  OPEN_SOURCE_ORGS, 
  OPEN_SOURCE_ACTIVITIES, 
  type OpenSourceOrg, 
  type OpenSourceActivity 
} from '../openSourceData';
import { playClickSound } from '../sound';
import { 
  OrgIcon, 
  GitMergeIcon, 
  GitPullRequestIcon, 
  GitIssueIcon 
} from '../RetroIcons';

export const HomeFeedView: React.FC = () => {
  const [selectedOrg, setSelectedOrg] = useState<OpenSourceOrg | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'pr_merged' | 'pr_raised' | 'issue_created'>('all');
  const [likesMap, setLikesMap] = useState<Record<string, number>>({});
  const [likedMap, setLikedMap] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const getOrgIdForRepo = (repo: string): string => {
    const r = repo.toLowerCase();
    if (r.includes('verilator')) return 'verilator';
    if (r.includes('circuitverse')) return 'circuitverse';
    if (r.includes('beekeeper')) return 'beekeeper';
    if (r.includes('godot')) return 'godot';
    if (r.includes('system-design') || r.includes('donnemartin')) return 'system-design';
    if (r.includes('rocketchat') || r.includes('rocket.chat')) return 'rocket-chat';
    if (r.includes('kairos')) return 'kairos';
    if (r.includes('grid')) return 'grid';
    return '';
  };

  const handleLike = (id: string, baseLikes: number) => {
    playClickSound();
    setLikedMap(prev => {
      const isLiked = !prev[id];
      setLikesMap(lPrev => ({
        ...lPrev,
        [id]: (lPrev[id] ?? baseLikes) + (isLiked ? 1 : -1)
      }));
      return { ...prev, [id]: isLiked };
    });
  };

  const handleCopyRef = (act: OpenSourceActivity) => {
    playClickSound();
    const text = `${act.repo}#${act.number} (${act.title}) - ${act.url}`;
    navigator.clipboard?.writeText(text);
    setCopiedId(act.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredActivities = OPEN_SOURCE_ACTIVITIES.filter(act => {
    if (filterType === 'all') return true;
    return act.type === filterType;
  });

  return (
    <div 
      className="retro-content-container w95-box-sunken"
      style={{
        flexDirection: 'column',
        overflow: 'hidden',
        padding: '0',
        backgroundColor: 'var(--w95-gray, #c0c0c0)',
        flex: 1,
        minHeight: 0,
        position: 'relative'
      }}
    >
      {/* 1. FIXED TOP: Organizations Bar (Stories Replacement) */}
      <div 
        className="w95-box-raised"
        style={{
          background: '#d4d0c8',
          padding: '6px 8px 4px 8px',
          flexShrink: 0,
          borderBottom: '2px solid #808080',
          display: 'flex',
          flexDirection: 'column',
          gap: 4
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 2px' }}>
          <span style={{ fontSize: 10, fontWeight: 'bold', fontFamily: 'monospace', color: '#000080', letterSpacing: '0.3px' }}>
            [ORGS & COMMUNITIES ACTIVE IN]
          </span>
          <span style={{ fontSize: 9, color: '#555', fontFamily: 'monospace' }}>
            {OPEN_SOURCE_ORGS.length} ORGS
          </span>
        </div>

        {/* Horizontally scrolling list of organization stories */}
        <div 
          style={{ 
            display: 'flex', 
            gap: 10, 
            overflowX: 'auto', 
            padding: '4px 2px 6px 2px',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          {OPEN_SOURCE_ORGS.map(org => (
            <div 
              key={org.id} 
              style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                gap: 3, 
                cursor: 'pointer', 
                flexShrink: 0 
              }}
              onClick={() => { playClickSound(); setSelectedOrg(org); }}
              title={`Click to view contributions in ${org.name}`}
            >
              {/* Circular Gradient Badge */}
              <div 
                style={{ 
                  width: 44, 
                  height: 44, 
                  borderRadius: '50%', 
                  padding: 2, 
                  background: `linear-gradient(135deg, ${org.badgeColor}, #94a3b8)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    backgroundColor: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid #cbd5e1',
                    overflow: 'hidden'
                  }}
                >
                  <OrgIcon orgId={org.id} size={24} />
                </div>
              </div>
              <span style={{ fontSize: 9.5, fontWeight: 'bold', maxWidth: 54, textAlign: 'center', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: '#111' }}>
                {org.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 2. ACTIVITY FILTER TOOLBAR */}
      <div 
        style={{
          background: '#c0c0c0',
          padding: '4px 8px',
          display: 'flex',
          gap: 4,
          alignItems: 'center',
          flexShrink: 0,
          borderBottom: '1px solid #808080',
          overflowX: 'auto',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          fontSize: 9.5
        }}
      >
        <span style={{ fontWeight: 'bold', color: '#222', marginRight: 4, fontFamily: 'monospace' }}>
          FEED:
        </span>
        <button
          className={filterType === 'all' ? 'w95-btn w95-box-sunken' : 'w95-btn'}
          style={{ fontSize: 9, padding: '1px 6px', fontWeight: filterType === 'all' ? 'bold' : 'normal', backgroundColor: filterType === 'all' ? '#b0aca4' : undefined }}
          onClick={() => { playClickSound(); setFilterType('all'); }}
        >
          All ({OPEN_SOURCE_ACTIVITIES.length})
        </button>
        <button
          className={filterType === 'pr_merged' ? 'w95-btn w95-box-sunken' : 'w95-btn'}
          style={{ fontSize: 9, padding: '1px 6px', fontWeight: filterType === 'pr_merged' ? 'bold' : 'normal', color: '#15803d', backgroundColor: filterType === 'pr_merged' ? '#b0aca4' : undefined }}
          onClick={() => { playClickSound(); setFilterType('pr_merged'); }}
        >
          Merged ({OPEN_SOURCE_ACTIVITIES.filter(a => a.type === 'pr_merged').length})
        </button>
        <button
          className={filterType === 'pr_raised' ? 'w95-btn w95-box-sunken' : 'w95-btn'}
          style={{ fontSize: 9, padding: '1px 6px', fontWeight: filterType === 'pr_raised' ? 'bold' : 'normal', color: '#7e22ce', backgroundColor: filterType === 'pr_raised' ? '#b0aca4' : undefined }}
          onClick={() => { playClickSound(); setFilterType('pr_raised'); }}
        >
          PRs Raised ({OPEN_SOURCE_ACTIVITIES.filter(a => a.type === 'pr_raised').length})
        </button>
        <button
          className={filterType === 'issue_created' ? 'w95-btn w95-box-sunken' : 'w95-btn'}
          style={{ fontSize: 9, padding: '1px 6px', fontWeight: filterType === 'issue_created' ? 'bold' : 'normal', color: '#b45309', backgroundColor: filterType === 'issue_created' ? '#b0aca4' : undefined }}
          onClick={() => { playClickSound(); setFilterType('issue_created'); }}
        >
          Issues ({OPEN_SOURCE_ACTIVITIES.filter(a => a.type === 'issue_created').length})
        </button>
      </div>

      {/* 3. SCROLLABLE FEED OF OPEN SOURCE ACTIVITIES */}
      <div 
        style={{
          flex: 1,
          minHeight: 0,
          overflowY: 'auto',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          padding: '8px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          backgroundColor: '#c0c0c0'
        }}
      >
        {filteredActivities.map(act => {
          const isLiked = !!likedMap[act.id];
          const currentLikes = likesMap[act.id] ?? act.likes;
          const isMerged = act.type === 'pr_merged';
          const isRaised = act.type === 'pr_raised';
          const isIssue = act.type === 'issue_created';

          return (
            <div 
              key={act.id} 
              className="w95-box-raised" 
              style={{ 
                background: '#d4d0c8', 
                padding: '8px', 
                display: 'flex', 
                flexDirection: 'column', 
                gap: 6,
                border: '1px solid #ffffff',
                borderRightColor: '#808080',
                borderBottomColor: '#808080'
              }}
            >
              {/* Activity Card Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 4 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {/* Status Badge */}
                  {isMerged && (
                    <span 
                      style={{ 
                        fontSize: 9, 
                        fontWeight: 'bold', 
                        padding: '1px 5px', 
                        backgroundColor: '#166534', 
                        color: '#dcfce7', 
                        fontFamily: 'monospace',
                        border: '1px solid #14532d',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 3
                      }}
                    >
                      <GitMergeIcon size={10} /> [PR MERGED]
                    </span>
                  )}
                  {isRaised && (
                    <span 
                      style={{ 
                        fontSize: 9, 
                        fontWeight: 'bold', 
                        padding: '1px 5px', 
                        backgroundColor: '#6b21a8', 
                        color: '#f3e8ff', 
                        fontFamily: 'monospace',
                        border: '1px solid #581c87',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 3
                      }}
                    >
                      <GitPullRequestIcon size={10} /> [PR OPEN]
                    </span>
                  )}
                  {isIssue && (
                    <span 
                      style={{ 
                        fontSize: 9, 
                        fontWeight: 'bold', 
                        padding: '1px 5px', 
                        backgroundColor: '#854d0e', 
                        color: '#fef9c3', 
                        fontFamily: 'monospace',
                        border: '1px solid #713f12',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 3
                      }}
                    >
                      <GitIssueIcon size={10} /> [ISSUE]
                    </span>
                  )}

                  {/* Repo Link */}
                  <a 
                    href={act.repoUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{ fontSize: 11, fontWeight: 'bold', color: '#000080', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                    onClick={() => playClickSound()}
                  >
                    {getOrgIdForRepo(act.repo) && (
                      <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                        <OrgIcon orgId={getOrgIdForRepo(act.repo)} size={14} />
                      </span>
                    )}
                    {act.repo}
                  </a>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 9.5, color: '#444', fontFamily: 'monospace' }}>
                  <span>#{act.number}</span>
                  <span>•</span>
                  <span>{act.date}</span>
                </div>
              </div>

              {/* Title */}
              <div style={{ fontSize: 11.5, fontWeight: 'bold', color: '#0f172a', lineHeight: 1.35 }}>
                {act.title}
              </div>

              {/* Branch Information */}
              {act.branch && (
                <div style={{ fontSize: 9.5, color: '#475569', fontFamily: 'monospace', background: '#e2e8f0', padding: '2px 5px', border: '1px solid #cbd5e1' }}>
                  Branch: {act.branch}
                </div>
              )}

              {/* Diff Snippet / Light WinDiff Code Box */}
              {act.diffSnippet && (
                <div 
                  className="w95-box-sunken"
                  style={{
                    backgroundColor: '#ffffff',
                    color: '#1f2937',
                    padding: '6px 8px',
                    fontFamily: 'Consolas, Monaco, "Courier New", monospace',
                    fontSize: 10,
                    lineHeight: 1.5,
                    overflowX: 'auto',
                    whiteSpace: 'pre-wrap',
                    border: '1px solid #7f7f7f'
                  }}
                >
                  {act.diffSnippet.split('\n').map((line, idx) => {
                    let color = '#374151';
                    let bg = 'transparent';
                    let borderLeft = '3px solid transparent';
                    let fontWeight: 'normal' | 'bold' = 'normal';

                    if (line.startsWith('+')) {
                      color = '#15803d'; // Crisp dark green
                      bg = '#dcfce7'; // Light green pastel
                      borderLeft = '3px solid #22c55e';
                      fontWeight = 'bold';
                    } else if (line.startsWith('-')) {
                      color = '#b91c1c'; // Crisp dark red
                      bg = '#fee2e2'; // Light red pastel
                      borderLeft = '3px solid #ef4444';
                      fontWeight = 'bold';
                    } else if (line.startsWith('@@')) {
                      color = '#000080'; // Classic Windows 95 navy blue
                      bg = '#f1f5f9'; // Soft slate
                      borderLeft = '3px solid #0284c7';
                      fontWeight = 'bold';
                    } else if (line.startsWith('[')) {
                      color = '#92400e'; // Dark amber
                      bg = '#fef3c7'; // Light warm amber
                      borderLeft = '3px solid #f59e0b';
                      fontWeight = 'bold';
                    }

                    return (
                      <div 
                        key={idx} 
                        style={{ 
                          color, 
                          backgroundColor: bg,
                          borderLeft,
                          padding: '1px 6px',
                          marginBottom: '1px',
                          fontWeight
                        }}
                      >
                        {line}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Summary Description */}
              <div style={{ fontSize: 10.5, color: '#27272a', lineHeight: 1.4, padding: '2px 0' }}>
                {act.summary}
              </div>

              {/* Stats Bar */}
              {act.stats && (
                <div style={{ fontSize: 9.5, color: '#52525b', fontFamily: 'monospace' }}>
                  {act.stats}
                </div>
              )}

              {/* Action Toolbar */}
              <div 
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  marginTop: 2,
                  paddingTop: 4,
                  borderTop: '1px solid #b0aca4'
                }}
              >
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <button 
                    className={`w95-btn ${isLiked ? 'pressed' : ''}`}
                    onClick={() => handleLike(act.id, act.likes)}
                    style={{ fontSize: 9.5, padding: '2px 7px', fontWeight: isLiked ? 'bold' : 'normal' }}
                    title="Star / Like this open source activity"
                  >
                    {isLiked ? '★ Starred' : '☆ Star'}
                  </button>

                  <a
                    href={act.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w95-btn"
                    onClick={() => playClickSound()}
                    style={{ 
                      fontSize: 9.5, 
                      padding: '2px 7px', 
                      textDecoration: 'none', 
                      color: '#000080', 
                      fontWeight: 'bold',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 3
                    }}
                    title="View PR/Issue directly on GitHub"
                  >
                    [↗] View on GitHub
                  </a>

                  <button
                    className="w95-btn"
                    onClick={() => handleCopyRef(act)}
                    style={{ fontSize: 9, padding: '2px 6px' }}
                    title="Copy PR reference to clipboard"
                  >
                    {copiedId === act.id ? 'Copied!' : 'Copy Ref'}
                  </button>
                </div>

                <div style={{ fontSize: 10, fontWeight: 'bold', color: '#333', fontFamily: 'monospace' }}>
                  {currentLikes.toLocaleString()} stars
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. MODAL: Organization Detail Dialog */}
      {selectedOrg && (
        <div 
          className="w95-modal-overlay" 
          onClick={() => setSelectedOrg(null)}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: 12
          }}
        >
          <div 
            className="w95-box-raised" 
            style={{ 
              width: '100%', 
              maxWidth: 340, 
              padding: 12, 
              background: '#c0c0c0', 
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              boxShadow: '3px 3px 10px rgba(0,0,0,0.5)'
            }} 
            onClick={e => e.stopPropagation()}
          >
            {/* Title Bar */}
            <div 
              style={{ 
                background: 'linear-gradient(90deg, #000080, #1084d0)', 
                color: '#fff', 
                padding: '2px 6px', 
                fontWeight: 'bold', 
                fontSize: 11,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <span>{selectedOrg.name} — Open Source</span>
              <button 
                className="w95-titlebar-btn"
                style={{ width: 14, height: 14, fontSize: 9 }}
                onClick={() => setSelectedOrg(null)}
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <div 
                style={{ 
                  width: 48, 
                  height: 48, 
                  borderRadius: '50%', 
                  background: `linear-gradient(135deg, ${selectedOrg.badgeColor}, #0f172a)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 2px 5px rgba(0,0,0,0.3)',
                  border: '1px solid #475569'
                }}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: '50%',
                    backgroundColor: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid #cbd5e1',
                    overflow: 'hidden'
                  }}
                >
                  <OrgIcon orgId={selectedOrg.id} size={26} />
                </div>
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 'bold' }}>{selectedOrg.name}</div>
                <div style={{ fontSize: 10, color: '#444', fontFamily: 'monospace' }}>{selectedOrg.handle}</div>
              </div>
            </div>

            <p style={{ fontSize: 11, color: '#111', lineHeight: 1.4, margin: '2px 0' }}>
              {selectedOrg.description}
            </p>

            <div className="w95-box-sunken" style={{ background: '#fff', padding: '6px 8px', fontSize: 10.5, lineHeight: 1.4 }}>
              <strong style={{ color: '#000080' }}>Contributions by Yash:</strong>
              <div style={{ marginTop: 2, color: '#222' }}>
                {selectedOrg.contributions}
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6, marginTop: 4 }}>
              <a 
                href={selectedOrg.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w95-btn"
                style={{ 
                  fontSize: 10, 
                  padding: '3px 10px', 
                  textDecoration: 'none', 
                  color: '#000080', 
                  fontWeight: 'bold',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4
                }}
                onClick={() => playClickSound()}
              >
                [↗] View on GitHub
              </a>
              <button 
                className="w95-btn" 
                style={{ fontSize: 10, padding: '3px 10px' }} 
                onClick={() => setSelectedOrg(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
