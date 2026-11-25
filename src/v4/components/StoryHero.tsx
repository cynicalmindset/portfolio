import React from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { playPaperClick } from '../storyAudio';

export const StoryHero: React.FC = () => {
  const handleScrollDown = () => {
    playPaperClick();
    const el = document.getElementById('chapter-curiosity');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="story-hero-section">
      <div className="story-hero-container">
        {/* Capsule Badge (like the Pinterest reference) */}
        <div className="story-pill-badge-outline">
          <Sparkles size={13} className="story-pill-icon" />
          <span>Ex SDE & Content @Workik • KIIT CSE</span>
        </div>

        {/* Editorial Grand Title */}
        <h1 className="story-hero-headline">
          Many Years Ago,
        </h1>

        <p className="story-hero-subhead">
          It probably started with curiosity.
        </p>

        {/* Narrative Opening */}
        <div className="story-hero-body">
          <p className="story-lead-text">
            How does an app work? What happens behind the screen? How do a few lines of code turn into something people can actually touch and use?
          </p>

          <p className="story-lead-text">
            At some point, I stopped being satisfied with just consuming technology. <em>I wanted to build it myself.</em>
          </p>

          <p className="story-lead-highlight">
            And that one thought opened up a rabbit hole I haven't really left since.
          </p>
        </div>

        {/* Scroll Invitation */}
        <div className="story-scroll-cue" onClick={handleScrollDown}>
          <span className="story-scroll-text">Scroll to read the story</span>
          <div className="story-scroll-mouse">
            <div className="story-mouse-wheel" />
          </div>
          <ChevronDown size={16} className="story-scroll-arrow" />
        </div>
      </div>
    </section>
  );
};
