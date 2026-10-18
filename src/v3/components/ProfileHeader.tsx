import React, { useState, useEffect } from 'react';
import { v3Profile } from '../data';
import { playClickSound, playDrumsOfLiberation } from '../sound';
import { StrawHatIcon } from '../RetroIcons';

interface ProfileHeaderProps {
  useReferenceText?: boolean;
  onOpenEasterEgg?: (tab: 'onepiece' | 'stevejobs' | 'elonmusk' | 'codes') => void;
}

const STORAGE_KEY_FOLLOWING = 'v3_is_following';
const STORAGE_KEY_FOLLOWERS_COUNT = 'v3_followers_count';
const BASE_FOLLOWERS = 30;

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

  const handleAvatarClick = () => {
    playClickSound();
    setAvatarClicks(prev => {
      const next = prev + 1;
      if (next >= 5) {
        playDrumsOfLiberation();
        setPirateHatActive(true);
        if (onOpenEasterEgg) {
          onOpenEasterEgg('onepiece');
        }
        return 0;
      }
      return next;
    });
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
    <div className="retro-profile-section">
      {/* Top Handle: Centered with grooved divider, matching reference design */}
      <div className="retro-profile-top-row">
        <div className="retro-profile-top-handle">
          {handle}
        </div>
      </div>

      <div className="retro-profile-divider" />

      {/* Hero: Avatar + Stats + Actions */}
      <div className="retro-profile-hero">
        {/* User PFP from assets */}
        <div 
          className="retro-avatar-container"
          onClick={handleAvatarClick}
          style={{ cursor: 'pointer', position: 'relative' }}
          title={avatarClicks > 0 ? `Click ${5 - avatarClicks} more times for a pirate secret!` : "Monkey D. Yash (Click 5x for pirate easter egg!)"}
        >
          <img 
            src={v3Profile.avatar} 
            alt={handle} 
            className="retro-avatar-img"
          />
          {pirateHatActive && (
            <div 
              style={{
                position: 'absolute',
                top: -12,
                left: '50%',
                transform: 'translateX(-50%)',
                filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.6))',
                pointerEvents: 'none'
              }}
            >
              <StrawHatIcon size={36} />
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
