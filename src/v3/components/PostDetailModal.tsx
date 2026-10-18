import React, { useState } from 'react';
import type { PostItem } from '../types';
import { playClickSound } from '../sound';

interface PostDetailModalProps {
  post: PostItem | null;
  onClose: () => void;
}

export const PostDetailModal: React.FC<PostDetailModalProps> = ({ post, onClose }) => {
  const [likes, setLikes] = useState(post ? post.likes : 0);
  const [hasLiked, setHasLiked] = useState(false);

  if (!post) return null;

  const handleLike = () => {
    playClickSound();
    if (hasLiked) {
      setLikes(prev => prev - 1);
      setHasLiked(false);
    } else {
      setLikes(prev => prev + 1);
      setHasLiked(true);
    }
  };

  return (
    <div className="w95-modal-overlay" onClick={onClose}>
      <div 
        className="w95-dialog-window w95-box-raised" 
        style={{
          width: 360,
          maxWidth: '92vw',
          height: 'auto',
          maxHeight: '88vh',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#d4d0c8',
          boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
          overflow: 'hidden'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dialog Title Bar */}
        <div className="w95-titlebar">
          <div className="w95-titlebar-left">
            <span className="w95-titlebar-text">Properties: {post.title}</span>
          </div>
          <div className="w95-titlebar-controls">
            <button 
              className="w95-titlebar-btn" 
              onClick={() => { playClickSound(); onClose(); }}
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Dialog Body */}
        <div className="w95-dialog-body">
          <div className="w95-dialog-img-frame w95-box-sunken">
            {post.image ? (
              <img src={post.image} alt={post.title} className="w95-dialog-img" />
            ) : (
              <div 
                style={{
                  width: '100%',
                  height: 140,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#11141c',
                  color: '#9ca3af',
                  fontFamily: 'monospace',
                  gap: 6
                }}
              >
                <span style={{ fontSize: 10, color: '#64748b' }}>[ NO PREVIEW ATTACHED ]</span>
                <span style={{ fontSize: 11, color: '#fbbf24', fontWeight: 'bold' }}>frontend to be build later</span>
              </div>
            )}
          </div>

          <div className="w95-dialog-title">{post.title}</div>
          <div style={{ color: '#666', fontSize: 10, marginBottom: 6 }}>
            {post.category} • {post.date} • ♥ {likes} Likes
          </div>

          <p className="w95-dialog-caption">{post.caption}</p>

          {post.specs && post.specs.length > 0 && (
            <div className="w95-dialog-specs w95-box-sunken">
              {post.specs.map(s => (
                <div key={s.label}>
                  <strong>{s.label}:</strong> {s.value}
                </div>
              ))}
            </div>
          )}

          {post.tags && (
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 12 }}>
              {post.tags.map(t => (
                <span key={t} style={{ background: '#dfdfdf', padding: '1px 4px', fontSize: 9 }}>
                  {t}
                </span>
              ))}
            </div>
          )}

          {/* Dialog Action Buttons */}
          <div className="w95-dialog-buttons-row">
            <button 
              className={`w95-btn ${hasLiked ? 'pressed' : ''}`}
              onClick={handleLike}
            >
              {hasLiked ? '♥ Liked' : '♥ Like'}
            </button>

            {post.externalUrl && (
              <a 
                href={post.externalUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="w95-btn"
                onClick={() => playClickSound()}
              >
                Launch URL...
              </a>
            )}

            <button 
              className="w95-btn"
              onClick={() => { playClickSound(); onClose(); }}
            >
              OK
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
