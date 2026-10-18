import React from 'react';
import type { PostItem } from '../types';
import { PixelMousePointer } from '../RetroIcons';
import { playClickSound } from '../sound';

interface PhotoGridProps {
  posts: PostItem[];
  onSelectPost: (post: PostItem) => void;
}

export const PhotoGrid: React.FC<PhotoGridProps> = ({ posts, onSelectPost }) => {
  return (
    <div className="retro-content-container w95-box-sunken">
      {/* 3x3 Grid Scroll Area - Scrollbar suppressed everywhere */}
      <div 
        className="retro-grid-scrollarea" 
        style={{
          width: '100%',
          overflowY: 'auto',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none'
        }}
      >
        <div className="retro-photo-grid">
          {posts.map((post, idx) => (
            <div 
              key={post.id} 
              className="retro-grid-item"
              onClick={() => {
                playClickSound();
                onSelectPost(post);
              }}
              title={post.title}
            >
              <img 
                src={post.image} 
                alt={post.title} 
                className="retro-grid-img" 
                loading="lazy"
              />

              {/* Tile 9 Easter Egg: Floating white pixel cursor on bottom right just like in the user's reference! */}
              {idx === 8 && (
                <PixelMousePointer />
              )}

              <div className="retro-grid-hover-overlay">
                <span>♥ {post.likes}</span>
                <span style={{ fontSize: 9 }}>OPEN</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
