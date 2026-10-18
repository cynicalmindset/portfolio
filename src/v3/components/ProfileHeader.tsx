import React, { useState, useEffect } from 'react';
import { v3Profile } from '../data';
import { 
  playClickSound, 
  playDrumsOfLiberation, 
  playMacStartupChime, 
  playRocketLaunchSound,
  playOpenWindowSound 
} from '../sound';
import { StrawHatIcon } from '../RetroIcons';

interface ProfileHeaderProps {
  useReferenceText?: boolean;
  onOpenEasterEgg?: (tab: 'onepiece' | 'stevejobs' | 'elonmusk' | 'codes') => void;
}

const STORAGE_KEY_FOLLOWING = 'v3_is_following';
const STORAGE_KEY_FOLLOWERS_COUNT = 'v3_followers_count';
const BASE_FOLLOWERS = 30;

const EASTER_EGGS: Array<{
  tab: 'onepiece' | 'stevejobs' | 'elonmusk' | 'codes';
  badgeTitle: string;
  badgeSub: string;
  sound: () => void;
}> = [
  {
    tab: 'onepiece',
    badgeTitle: '🏴‍☠️ JOYBOY / MONKEY D. YASH',
    badgeSub: 'Bounty: ฿3,000,000,000 • Drums of Liberation!',
    sound: playDrumsOfLiberation,
  },
  {
    tab: 'stevejobs',
    badgeTitle: '🍎 STEVE JOBS / THINK DIFFERENT',
    badgeSub: 'Macintosh 1984 Chime • One More Thing...',
    sound: playMacStartupChime,
  },
  {
    tab: 'elonmusk',
    badgeTitle: '🚀 ELON MUSK / OCCUPY MARS',
    badgeSub: 'Starship Engine Roar • Plaid Speed!',
    sound: playRocketLaunchSound,
  },
  {
    tab: 'codes',
    badgeTitle: '⭐ SECRET CHEAT CODES VAULT',
    badgeSub: 'Konami Code & Retro Cheat Engine!',
    sound: playOpenWindowSound,
  },
];

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ 
  useReferenceText = false,
  onOpenEasterEgg
}) => {
  const [isFollowing, setIsFollowing] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_FOLLOWING) === 'true';
    } catch {
      return false;
    }
  });

  const [followersCount, setFollowersCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_FOLLOWERS_COUNT);
      const parsed = saved ? parseInt(saved, 10) : BASE_FOLLOWERS;
      if (parsed > 500) {
        localStorage.setItem(STORAGE_KEY_FOLLOWERS_COUNT, BASE_FOLLOWERS.toString());
        return BASE_FOLLOWERS;
      }
      return parsed;
    } catch {
      return BASE_FOLLOWERS;
    }
  });

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [avatarClicks, setAvatarClicks] = useState(0);
  const [pirateHatActive, setPirateHatActive] = useState(false);
  const [avatarJiggling, setAvatarJiggling] = useState(false);
  const [easterToast, setEasterToast] = useState<{ title: string; sub: string } | null>(null);

  // Immediate Easter Egg Trigger on Profile Picture Click!
  const handleAvatarClick = () => {
    // 1. Immediately place Straw Hat on avatar and trigger pulse aura
    setPirateHatActive(true);
    setAvatarJiggling(true);
    setTimeout(() => setAvatarJiggling(false), 650);

    // 2. Pick current easter egg tab (starts with legendary Joyboy!)
    const currentEgg = EASTER_EGGS[avatarClicks % EASTER_EGGS.length];

    // 3. Play signature synthesized retro audio
    currentEgg.sound();

    // 4. Pop up floating retro toast badge
    setEasterToast({
      title: currentEgg.badgeTitle,
      sub: currentEgg.badgeSub
    });
    setTimeout(() => setEasterToast(null), 2400);

    // 5. Open full Easter Egg Vault modal right away!
    if (onOpenEasterEgg) {
      onOpenEasterEgg(currentEgg.tab);
    }

    setAvatarClicks(prev => prev + 1);
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_FOLLOWING, isFollowing.toString());
      localStorage.setItem(STORAGE_KEY_FOLLOWERS_COUNT, followersCount.toString());
    } catch {
      // Ignore storage errors
    }
  }, [isFollowing, followersCount]);

  // Clean, simple follow toggle — ZERO AI, ZERO popups!
  const handleFollowClick = () => {
    playClickSound();
    if (!isFollowing) {
      setFollowersCount(prev => prev + 1);
      setIsFollowing(true);
    } else {
      setFollowersCount(prev => Math.max(BASE_FOLLOWERS, prev - 1));
      setIsFollowing(false);
    }
  };

  const handleSendMessage = () => {
    playClickSound();
    const email = 'yashguptaadfg@gmail.com';
    const subject = encodeURIComponent('Opportunity / Project Collaboration (via Instagram.exe)');
    const body = encodeURIComponent('Hi Yash,\n\nI came across your portfolio and wanted to get in touch regarding...');
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`;
    
    // Open Gmail directly in browser
    window.open(gmailUrl, '_blank');
  };

  // Formatted followers string: "30"
  const formattedFollowers = followersCount >= 1000 
    ? (followersCount / 1000).toFixed(1).replace('.', ',') + 'k'
    : followersCount.toString();

  // Content either matching the user's portfolio or reference
  const handle = useReferenceText ? 'mishapetrick' : v3Profile.handle;
  const company = useReferenceText ? 'Petrick Animation Co.' : v3Profile.displayName;
  const email = 'yashguptaadfg@gmail.com';
  const website = useReferenceText ? 'petrick.ru' : v3Profile.website;
  const websiteUrl = useReferenceText ? 'https://petrick.ru' : v3Profile.websiteUrl;

  return (
    <div className="retro-profile-section" style={{ position: 'relative' }}>
      {/* Top Handle: Centered with grooved divider, matching reference design */}
      <div className="retro-profile-top-row">
        <div className="retro-profile-top-handle">
          {handle}
        </div>
      </div>

      <div className="retro-profile-divider" />

      {/* Floating Easter Egg Toast Notification when profile pic is clicked */}
      {easterToast && (
        <div 
          className="w95-box-raised"
          style={{
            marginBottom: 8,
            backgroundColor: '#ffffdd',
            border: '2px solid #854d0e',
            padding: '4px 10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '1px 2px 6px rgba(0,0,0,0.3)',
            animation: 'easterBubbleFloat 0.25s ease'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 11, fontWeight: 'bold', color: '#78350f' }}>{easterToast.title}</span>
            <span style={{ fontSize: 9.5, color: '#92400e' }}>{easterToast.sub}</span>
          </div>
          <span style={{ fontSize: 14 }}>⚡</span>
        </div>
      )}

      {/* Hero: Avatar + Stats + Actions */}
      <div className="retro-profile-hero">
        {/* User PFP from assets with instant easter egg trigger */}
        <div 
          className={`retro-avatar-container ${avatarJiggling ? 'avatar-jiggling' : ''}`}
          onClick={handleAvatarClick}
          style={{ 
            cursor: 'pointer', 
            position: 'relative',
            boxShadow: pirateHatActive ? '0 0 14px rgba(245, 158, 11, 0.85), 0 2px 4px rgba(0,0,0,0.3)' : undefined
          }}
          title="⚡ Click me for secret easter eggs! 🏴‍☠️ 🍎 🚀 ⭐"
        >
          <div className="retro-avatar-inner">
            <img 
              src={v3Profile.avatar} 
              alt={handle} 
              className="retro-avatar-img"
            />
          </div>
          {pirateHatActive && (
            <div 
              style={{
                position: 'absolute',
                top: -14,
                left: '50%',
                transform: 'translateX(-50%)',
                filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.6))',
                pointerEvents: 'none',
                animation: 'strawHatPop 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
              }}
            >
              <StrawHatIcon size={42} />
            </div>
          )}
        </div>

        {/* Stats and Action Buttons */}
        <div className="retro-stats-and-action">
          <div className="retro-stats-row">
            <div className="retro-stat-col" onClick={() => playClickSound()} title="Total Projects & Posts">
              <div className="retro-stat-num">{v3Profile.postsCount}</div>
              <div className="retro-stat-label">posts</div>
            </div>
            <div 
              className="retro-stat-col" 
              onClick={() => playClickSound()}
              title={`Followers: ${followersCount.toLocaleString()}`}
            >
              <div className="retro-stat-num">{formattedFollowers}</div>
              <div className="retro-stat-label">followers</div>
            </div>
            <div className="retro-stat-col" onClick={() => playClickSound()} title="Following">
              <div className="retro-stat-num">{v3Profile.followingCount}</div>
              <div className="retro-stat-label">following</div>
            </div>
          </div>

          {/* Action Row: Follow AND Send Message side by side in the same row! */}
          <div className="retro-actions-row" style={{ position: 'relative' }}>
            <button 
              className={`w95-btn retro-follow-btn ${isFollowing ? 'pressed' : ''}`}
              onClick={handleFollowClick}
              title={isFollowing ? "Click to unfollow" : "Click to follow"}
            >
              {isFollowing ? '✓ Following' : '+ Follow'}
            </button>

            <button 
              className="w95-btn retro-message-btn"
              onClick={handleSendMessage}
              title="Open Gmail to yashguptaadfg@gmail.com"
            >
              Send Message
            </button>

            <button 
              className={`w95-btn retro-dropdown-btn ${dropdownOpen ? 'pressed' : ''}`}
              onClick={() => { playClickSound(); setDropdownOpen(prev => !prev); }}
              aria-label="More options"
              title="Options"
            >
              ▼
            </button>

            {dropdownOpen && (
              <div 
                className="w95-menu-dropdown w95-box-raised" 
                style={{ right: 0, left: 'auto', top: '105%', width: 170 }}
              >
                <div 
                  className="w95-menu-drop-row"
                  onClick={() => {
                    setDropdownOpen(false);
                    handleSendMessage();
                  }}
                >
                  Compose Mail (Gmail)
                </div>
                <div 
                  className="w95-menu-drop-row"
                  onClick={() => {
                    playClickSound();
                    setDropdownOpen(false);
                    navigator.clipboard.writeText(window.location.href);
                    alert('Profile URL copied to clipboard.');
                  }}
                >
                  Copy Profile Link
                </div>
                <div className="w95-menu-drop-sep" />
                <div 
                  className="w95-menu-drop-row"
                  onClick={() => {
                    playClickSound();
                    setDropdownOpen(false);
                    window.open(websiteUrl, '_blank');
                  }}
                >
                  Visit GitHub &gt;&gt;
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bio details */}
      <div className="retro-bio-section">
        <div className="retro-bio-company">{company}</div>
        <a 
          href={`mailto:${email}`} 
          className="retro-bio-email"
          onClick={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          title="Click to compose email in Gmail"
        >
          {email}
        </a>
        <a href={websiteUrl} target="_blank" rel="noreferrer" className="retro-bio-website">
          {website}
        </a>
      </div>
    </div>
  );
};
