import React, { useState, useMemo } from 'react';
import { TitleBar } from './components/TitleBar';
import { MenuBar } from './components/MenuBar';
import { ProfileHeader } from './components/ProfileHeader';
import { TabNavigation } from './components/TabNavigation';
import { PhotoGrid } from './components/PhotoGrid';
import { BottomNav } from './components/BottomNav';
import { PostDetailModal } from './components/PostDetailModal';
import { RetroProjectsView } from './components/RetroProjectsView';
import { RetroMap } from './components/RetroMap';
import { RetroGithubView } from './components/RetroGithubView';
import { SearchView } from './components/SearchView';
import { ResumePdfViewer } from './components/ResumePdfViewer';
import { ExperienceView } from './components/ExperienceView';
import { ActivityView } from './components/ActivityView';
import { v3Posts } from './data';
import { loadGridImages } from './gridImages';
import type { ViewTab, BottomNavTab, PostItem } from './types';
import { playClickSound, playOpenWindowSound } from './sound';

interface InstagramWindowProps {
  onMinimize?: () => void;
  onClose?: () => void;
  useReferenceText?: boolean;
  onOpenEasterEgg?: (tab: 'onepiece' | 'stevejobs' | 'elonmusk' | 'codes') => void;
}

export const InstagramWindow: React.FC<InstagramWindowProps> = ({
  onMinimize = () => {},
  onClose = () => {},
  useReferenceText = false,
  onOpenEasterEgg,
}) => {
  const [isMaximized, setIsMaximized] = useState(false);
  const [activeTab, setActiveTab] = useState<ViewTab>('images');
  const [activeBottomNav, setActiveBottomNav] = useState<BottomNavTab>('profile');
  const [selectedPost, setSelectedPost] = useState<PostItem | null>(null);
  const [showAbout, setShowAbout] = useState(false);

  // Dynamic images from src/assets/grid_images/ folder
  const gridImages = useMemo(() => {
    const loaded = loadGridImages();
    return loaded.length > 0 ? loaded : v3Posts;
  }, []);

  const handleToggleMaximize = () => {
    setIsMaximized(prev => !prev);
  };

  const handleSelectPost = (post: PostItem) => {
    playOpenWindowSound();
    setSelectedPost(post);
  };

  return (
    <>
      <div 
        className={`instagram-window-wrapper w95-box-raised ${isMaximized ? 'maximized' : ''}`}
        id="instagram-main-window"
      >
        {/* Title Bar */}
        <TitleBar 
          title="Instagram.exe"
          isMaximized={isMaximized}
          onMinimize={onMinimize}
          onToggleMaximize={handleToggleMaximize}
          onClose={onClose}
        />

        {/* Menu Bar */}
        <MenuBar 
          onSelectTab={(tab) => {
            setActiveBottomNav('profile');
            if (tab === 'grid') setActiveTab('images');
            else if (tab === 'list') setActiveTab('projects');
            else if (tab === 'places') setActiveTab('location');
            else if (tab === 'tagged') setActiveTab('github');
          }}
          onOpenAbout={() => setShowAbout(true)}
          onToggleMaximize={handleToggleMaximize}
          onClose={onClose}
          onOpenEasterEgg={onOpenEasterEgg}
        />

        {/* Main Application Body */}
        <div className="instagram-window-body">
          {/* Main Profile View: Displays Profile Header + 4 Tabs */}
          {activeBottomNav === 'profile' && (
            <>
              {/* Profile Header (PFP, Follow + Send Message in same row, dynamic follower count, AI trigger) */}
              <ProfileHeader 
                useReferenceText={useReferenceText} 
                onOpenEasterEgg={onOpenEasterEgg}
              />

              {/* 4 Tabs Bar: 1. Images | 2. Projects | 3. Retro Map | 4. GitHub Activities */}
              <TabNavigation 
                activeTab={activeTab} 
                onSelectTab={setActiveTab} 
              />

              {/* Tab 1: Images (auto-mounted from src/assets/grid_images) */}
              {activeTab === 'images' && (
                <PhotoGrid 
                  posts={gridImages} 
                  onSelectPost={handleSelectPost} 
                />
              )}

              {/* Tab 2: Projects as it is */}
              {activeTab === 'projects' && (
                <RetroProjectsView onSelectProject={handleSelectPost} />
              )}

              {/* Tab 3: Retro Map */}
              {activeTab === 'location' && (
                <RetroMap />
              )}

              {/* Tab 4: GitHub Activities */}
              {activeTab === 'github' && (
                <RetroGithubView />
              )}
            </>
          )}

          {/* Bottom Nav 1: GitHub Live Stream (The first icon is now GitHub!) */}
          {(activeBottomNav === 'home' || (activeBottomNav as string) === 'github') && (
            <ActivityView />
          )}

          {/* Bottom Nav 2: Search View (All Profiles: GitHub, LinkedIn, Resume, Twitter, LeetCode, Codeforces, Email) */}
          {activeBottomNav === 'search' && (
            <SearchView />
          )}

          {/* Bottom Nav 3: Resume PDF Viewer directly on the web */}
          {activeBottomNav === 'resume' && (
            <ResumePdfViewer />
          )}

          {/* Bottom Nav 4: Experience View (Work, Open Source & Education) */}
          {(activeBottomNav === 'activity' || (activeBottomNav as string) === 'experience') && (
            <ExperienceView onNavigateToResume={() => setActiveBottomNav('resume')} />
          )}

          {/* Bottom 5-Button Navigation Bar (All Workable!) */}
          <BottomNav 
            activeNav={activeBottomNav}
            onSelectNav={(nav) => {
              setActiveBottomNav(nav);
            }}
          />
        </div>
      </div>

      {/* Post Viewer Modal */}
      {selectedPost && (
        <PostDetailModal 
          post={selectedPost} 
          onClose={() => setSelectedPost(null)} 
        />
      )}

      {/* About Instagram.exe Dialog */}
      {showAbout && (
        <div className="w95-modal-overlay" onClick={() => setShowAbout(false)}>
          <div 
            className="w95-dialog-window w95-box-raised" 
            style={{ 
              width: 340, 
              maxWidth: '92vw', 
              height: 'auto', 
              maxHeight: '88vh', 
              display: 'flex', 
              flexDirection: 'column', 
              backgroundColor: '#d4d0c8',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(0,0,0,0.6)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w95-titlebar">
              <span className="w95-titlebar-text">About Instagram.exe</span>
              <button 
                className="w95-titlebar-btn" 
                onClick={() => { playClickSound(); setShowAbout(false); }}
              >
                ✕
              </button>
            </div>
            <div className="w95-dialog-body" style={{ textAlign: 'center', padding: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
                <div className="w95-box-sunken" style={{ padding: 6, background: '#fff' }}>
                  <span style={{ fontWeight: 'bold', fontSize: 13, color: '#000080', fontFamily: 'monospace' }}>[INSTAGRAM.EXE]</span>
                </div>
              </div>
              <div style={{ fontWeight: 'bold', fontSize: 13, marginBottom: 4 }}>Instagram for Windows 95</div>
              <div style={{ fontSize: 11, color: '#444', marginBottom: 12 }}>
                Version 3.0 (Build 1998.10.18)<br />
                Copyright © 1995-1998 Yash Raj Gupta (@allabouttyash)
              </div>
              <p style={{ fontSize: 10, lineHeight: 1.4, margin: '8px 0', textAlign: 'left', background: '#eee', padding: 8 }}>
                Hardware Requirements:<br />
                • 486DX or Pentium 75MHz Processor<br />
                • 16MB RAM, SVGA 256-color display adapter<br />
                • 14.4k or 56k dial-up modem connected
              </p>
              <button 
                className="w95-btn" 
                style={{ width: 80, margin: '8px auto 0' }}
                onClick={() => { playClickSound(); setShowAbout(false); }}
              >
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
