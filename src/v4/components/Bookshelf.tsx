import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { playPaperClick } from '../storyAudio';
import { X, Quote, Sparkles, Compass } from 'lucide-react';

export interface Book {
  id: string;
  title: string;
  author: string;
  shelf: 'philosophy' | 'behavior';
  category: string;
  color: string;
  accentColor?: string;
  width: number; // width in px
  height: number; // height in px
  tilt?: number; // rotation angle in deg (e.g. -5, 4)
  takeaway: string;
  quote: string;
  pages?: string;
  ribbonColor?: string;
}

export interface HorizontalBook {
  id: string;
  title: string;
  author: string;
  category: string;
  color: string;
  accentColor?: string;
  height: number; // thickness in px
  width: number; // horizontal width in px
  takeaway: string;
  quote: string;
  pages?: string;
}

// ============================================================================
// SHELF 1: Philosophy, Strategy & Human Nature (6 Standing Volumes)
// ============================================================================
const SHELF_1_BOOKS: Book[] = [
  {
    id: '48-laws-of-power',
    title: 'The 48 Laws of Power',
    author: 'Robert Greene',
    shelf: 'philosophy',
    category: 'Strategy & Power Dynamics',
    color: '#18181b', // Obsidian
    accentColor: '#facc15', // Imperial gold foil
    width: 46,
    height: 242,
    tilt: -4,
    takeaway: 'Power dynamics operate silently in every room. Emotional self-control, discretion, and understanding human motives isn\'t malice — it\'s survival.',
    quote: 'Never outshine the master. Conceal your intentions. Always say less than necessary.',
    pages: '452 pages',
  },
  {
    id: 'art-of-war',
    title: 'The Art of War',
    author: 'Sun Tzu',
    shelf: 'philosophy',
    category: 'Classical Strategy',
    color: '#991b1b', // Cinnabar crimson
    accentColor: '#fef08a', // Parchment gold
    width: 32,
    height: 218,
    tilt: 0,
    takeaway: 'The supreme art of war is to subdue the enemy without fighting. Mastery is won through foresight, perception, and choosing battles wisely before confrontation.',
    quote: 'In the midst of chaos, there is also opportunity.',
    pages: '273 pages',
  },
  {
    id: 'art-of-seduction',
    title: 'The Art of Seduction',
    author: 'Robert Greene',
    shelf: 'philosophy',
    category: 'Psychology & Charisma',
    color: '#581c87', // Royal plum velvet
    accentColor: '#fde047', // Warm gold
    width: 40,
    height: 236,
    tilt: 0,
    takeaway: 'Seduction is the ultimate soft power — the psychological craft of entering someone else\'s mind, reflecting their unspoken desires, and orchestrating anticipation.',
    quote: 'Charm is the ability to make someone forget their doubts.',
    pages: '468 pages',
  },
  {
    id: 'metamorphosis',
    title: 'Metamorphosis',
    author: 'Franz Kafka',
    shelf: 'philosophy',
    category: 'Existential Alienation',
    color: '#292524', // Raw espresso charcoal
    accentColor: '#e7e5e4', // Bleached bone
    width: 28,
    height: 204,
    tilt: 3,
    takeaway: 'Gregor Samsa waking up as an insect exposes how conditional human affection and societal acceptance are once someone ceases to be economically useful.',
    quote: 'I cannot make anyone understand what is happening inside me. I cannot even make it clear to myself.',
    pages: '201 pages',
  },
  {
    id: 'the-stranger',
    title: 'The Stranger',
    author: 'Albert Camus',
    shelf: 'philosophy',
    category: 'Absurdist Fiction',
    color: '#c2410c', // Sun-faded Mediterranean terracotta
    accentColor: '#ffedd5', // Sunlit sand
    width: 26,
    height: 196,
    tilt: 0,
    takeaway: 'Meursault refuses to perform fabricated remorse or emotion for society, confronting the gentle indifference of the universe with radical, unfiltered honesty.',
    quote: 'I opened myself to the gentle indifference of the world.',
    pages: '159 pages',
  },
  {
    id: 'courage-to-be-disliked',
    title: 'The Courage to Be Disliked',
    author: 'I. Kishimi & F. Koga',
    shelf: 'philosophy',
    category: 'Adlerian Psychology',
    color: '#1e3a8a', // Deep indigo
    accentColor: '#93c5fd', // Soft sky blue
    width: 34,
    height: 226,
    tilt: -3,
    takeaway: 'The separation of tasks: what other people think of you is their task, not yours. Real freedom requires having the inner peace to live without universal approval.',
    quote: 'The courage to be happy also includes the courage to be disliked.',
    pages: '288 pages',
  },
];

// ============================================================================
// SHELF 2: Rationality, Mindset & Gripping Fiction (Horizontal + Vertical)
// ============================================================================
const SHELF_2_HORIZONTAL: HorizontalBook[] = [
  {
    id: 'rich-dad-poor-dad',
    title: 'Rich Dad Poor Dad',
    author: 'Robert Kiyosaki',
    category: 'Financial Psychology',
    color: '#7e22ce', // Deep purple
    accentColor: '#facc15',
    height: 24,
    width: 140,
    takeaway: 'The crucial distinction between acquiring genuine income-producing assets versus accumulating liabilities you mistakenly believe are wealth.',
    quote: 'Don\'t work for money; make money work for you.',
    pages: '336 pages',
  },
  {
    id: 'good-girl-bad-blood',
    title: 'Good Girl, Bad Blood',
    author: 'Holly Jackson',
    category: 'Mystery & Crime Thriller',
    color: '#0f766e', // Dark petrol teal noir
    accentColor: '#5eead4',
    height: 24,
    width: 130,
    takeaway: 'Pip Fitz-Amobi investigates Jamie Reynolds\' disappearance when local police refuse to act, uncovering dark town secrets and probing the ethics of true crime podcasting.',
    quote: 'Real justice doesn\'t always wait for permission.',
    pages: '417 pages',
  },
];

const SHELF_2_VERTICAL: Book[] = [
  {
    id: 'thinking-clearly',
    title: 'The Art of Thinking Clearly',
    author: 'Rolf Dobelli',
    shelf: 'behavior',
    category: 'Cognitive Biases',
    color: '#d97706', // Amber gold
    accentColor: '#fef3c7',
    width: 32,
    height: 216,
    tilt: -5,
    takeaway: 'A systematic catalog of cognitive traps — from sunk cost fallacy to confirmation bias. Better decisions come from eliminating thinking errors rather than chasing genius.',
    quote: 'Eliminate thinking errors, and wisdom and happiness will follow naturally.',
    pages: '384 pages',
  },
  {
    id: 'surrounded-by-idiots',
    title: 'Surrounded by Idiots',
    author: 'Thomas Erikson',
    shelf: 'behavior',
    category: 'Behavioral Psychology',
    color: '#dc2626', // Bold DISA red
    accentColor: '#ffffff',
    width: 30,
    height: 210,
    tilt: 0,
    takeaway: 'People aren\'t difficult out of spite; their personality types (Red, Yellow, Green, Blue) wire them differently. Communication always happens on the listener\'s terms.',
    quote: 'Communication happens on the listener\'s terms, not yours.',
    pages: '304 pages',
  },
  {
    id: 'subtle-art',
    title: 'The Subtle Art of Not Giving a F*ck',
    author: 'Mark Manson',
    shelf: 'behavior',
    category: 'Practical Stoicism',
    color: '#ea580c', // Bright safety orange
    accentColor: '#ffffff',
    width: 32,
    height: 214,
    tilt: 0,
    takeaway: 'You have a limited amount of care to invest in life. The key to freedom is choosing what problems are genuinely worth struggling for, and letting go of the trivial.',
    quote: 'Who you are is defined by what you’re willing to struggle for.',
    pages: '224 pages',
  },
  {
    id: 'as-good-as-dead',
    title: 'As Good as Dead',
    author: 'Holly Jackson',
    shelf: 'behavior',
    category: 'Psychological Thriller',
    color: '#450a0a', // Deep blood wine / noir
    accentColor: '#fca5a5',
    width: 36,
    height: 228,
    tilt: 4,
    takeaway: 'The chilling finale of the AGGGTM trilogy where Pip Fitz-Amobi turns from detective to prey, navigating trauma, stalker threats, and the blurred boundaries of moral justice.',
    quote: 'How far would you go to protect the truth when the truth wants you dead?',
    pages: '464 pages',
  },
];

export const Bookshelf: React.FC = () => {
  const [hoveredBook, setHoveredBook] = useState<Book | HorizontalBook | null>(null);
  const [hoveredPosition, setHoveredPosition] = useState<{ x: number; y: number } | null>(null);
  const [inspectedBook, setInspectedBook] = useState<Book | HorizontalBook | null>(null);

  const handleBookHover = (book: Book | HorizontalBook, e: React.MouseEvent<HTMLDivElement>) => {
    playPaperClick();
    setHoveredBook(book);
    const rect = e.currentTarget.getBoundingClientRect();
    setHoveredPosition({
      x: rect.left + rect.width / 2,
      y: rect.top,
    });
  };

  const handleBookLeave = () => {
    setHoveredBook(null);
    setHoveredPosition(null);
  };

  const handleBookClick = (book: Book | HorizontalBook) => {
    playPaperClick();
    setInspectedBook(book);
  };

  const closeInspection = () => {
    playPaperClick();
    setInspectedBook(null);
  };

  return (
    <div className="bookshelf-showcase-container">
      
      {/* Sunlight Wall Cast Shadow Overlay */}
      <div className="bookshelf-sunlight-wash" aria-hidden="true" />

      {/* Floating Hover Badge Pill Tooltip */}
      {hoveredBook && hoveredPosition && (
        <div 
          className="bookshelf-floating-tooltip-pill"
          style={{
            left: `${hoveredPosition.x}px`,
            top: `${hoveredPosition.y - 14}px`,
          }}
        >
          <span className="tooltip-title">{hoveredBook.title}</span>
          <span className="tooltip-author">by {hoveredBook.author}</span>
          <span className="tooltip-action">Click to inspect</span>
        </div>
      )}

      {/* ========================================================
          SHELF 1: Philosophy, Strategy & Human Nature
          ======================================================== */}
      <div className="bookshelf-unit">
        
        {/* Floating Pill Label for Shelf 1 */}
        <div className="bookshelf-floating-shelf-badge shelf-badge-top">
          <Sparkles size={13} className="shelf-badge-sparkle" />
          <span>Philosophy, Strategy & Human Nature</span>
        </div>

        {/* Books on Shelf 1 */}
        <div className="bookshelf-row shelf-row-top">
          {SHELF_1_BOOKS.map((book) => {
            const isHovered = hoveredBook?.id === book.id;
            return (
              <div
                key={book.id}
                className={`tactile-book-spine ${isHovered ? 'book-hovered' : ''}`}
                style={{
                  width: `${book.width}px`,
                  height: `${book.height}px`,
                  backgroundColor: book.color,
                  transform: `rotate(${book.tilt || 0}deg) ${isHovered ? 'translateY(-16px) scale(1.03)' : ''}`,
                }}
                onMouseEnter={(e) => handleBookHover(book, e)}
                onMouseLeave={handleBookLeave}
                onClick={() => handleBookClick(book)}
                role="button"
                tabIndex={0}
                aria-label={`${book.title} by ${book.author}`}
              >
                {/* Book Spine Texture and Highlights */}
                <div className="spine-light-crease" />
                <div className="spine-foil-line top-foil" style={{ borderColor: book.accentColor || 'rgba(255,255,255,0.3)' }} />
                
                {/* Vertical Spine Title */}
                <span 
                  className="spine-title-vertical"
                  style={{ color: book.accentColor || '#ffffff' }}
                >
                  {book.title}
                </span>

                <div className="spine-foil-line bottom-foil" style={{ borderColor: book.accentColor || 'rgba(255,255,255,0.3)' }} />
                <div className="spine-shadow-crease" />
              </div>
            );
          })}
        </div>

        {/* 3D Wooden Plank Shelf 1 */}
        <div className="wooden-shelf-plank">
          <div className="wooden-shelf-top-surface" />
          <div className="wooden-shelf-front-bevel" />
          <div className="wooden-shelf-cast-shadow" />
        </div>
      </div>

      {/* ========================================================
          SHELF 2: Behavior, Wealth & Gripping Fiction
          ======================================================== */}
      <div className="bookshelf-unit shelf-unit-bottom">
        
        {/* Floating Pill Label for Shelf 2 */}
        <div className="bookshelf-floating-shelf-badge shelf-badge-bottom">
          <Compass size={13} className="shelf-badge-sparkle" />
          <span>Behavior, Mindset & Gripping Fiction</span>
        </div>

        {/* Books on Shelf 2 */}
        <div className="bookshelf-row shelf-row-bottom">
          
          {/* Left Vertical Books (The Art of Thinking Clearly, Surrounded by Idiots, Subtle Art) */}
          {SHELF_2_VERTICAL.slice(0, 3).map((book) => {
            const isHovered = hoveredBook?.id === book.id;
            return (
              <div
                key={book.id}
                className={`tactile-book-spine ${isHovered ? 'book-hovered' : ''}`}
                style={{
                  width: `${book.width}px`,
                  height: `${book.height}px`,
                  backgroundColor: book.color,
                  transform: `rotate(${book.tilt || 0}deg) ${isHovered ? 'translateY(-16px) scale(1.03)' : ''}`,
                }}
                onMouseEnter={(e) => handleBookHover(book, e)}
                onMouseLeave={handleBookLeave}
                onClick={() => handleBookClick(book)}
                role="button"
                tabIndex={0}
                aria-label={`${book.title} by ${book.author}`}
              >
                <div className="spine-light-crease" />
                <div className="spine-foil-line top-foil" style={{ borderColor: book.accentColor || 'rgba(255,255,255,0.3)' }} />
                <span 
                  className="spine-title-vertical"
                  style={{ color: book.accentColor || '#ffffff' }}
                >
                  {book.title}
                </span>
                <div className="spine-foil-line bottom-foil" style={{ borderColor: book.accentColor || 'rgba(255,255,255,0.3)' }} />
                <div className="spine-shadow-crease" />
              </div>
            );
          })}

          {/* Center Horizontal Stack of 2 Books (Rich Dad Poor Dad + Good Girl, Bad Blood) */}
          <div className="horizontal-book-stack">
            {SHELF_2_HORIZONTAL.map((hBook) => {
              const isHovered = hoveredBook?.id === hBook.id;
              return (
                <div
                  key={hBook.id}
                  className={`horizontal-stack-book ${isHovered ? 'hbook-hovered' : ''}`}
                  style={{
                    backgroundColor: hBook.color,
                    height: `${hBook.height}px`,
                    width: `${hBook.width}px`,
                  }}
                  onMouseEnter={(e) => handleBookHover(hBook, e)}
                  onMouseLeave={handleBookLeave}
                  onClick={() => handleBookClick(hBook)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${hBook.title} by ${hBook.author}`}
                >
                  <div className="hbook-spine-highlight" />
                  <span className="hbook-title" style={{ color: hBook.accentColor || '#ffffff' }}>
                    {hBook.title}
                  </span>
                  <div className="hbook-spine-shadow" />
                </div>
              );
            })}
          </div>

          {/* Right Vertical Book (As Good as Dead) */}
          {SHELF_2_VERTICAL.slice(3).map((book) => {
            const isHovered = hoveredBook?.id === book.id;
            return (
              <div
                key={book.id}
                className={`tactile-book-spine ${isHovered ? 'book-hovered' : ''}`}
                style={{
                  width: `${book.width}px`,
                  height: `${book.height}px`,
                  backgroundColor: book.color,
                  transform: `rotate(${book.tilt || 0}deg) ${isHovered ? 'translateY(-16px) scale(1.03)' : ''}`,
                }}
                onMouseEnter={(e) => handleBookHover(book, e)}
                onMouseLeave={handleBookLeave}
                onClick={() => handleBookClick(book)}
                role="button"
                tabIndex={0}
                aria-label={`${book.title} by ${book.author}`}
              >
                <div className="spine-light-crease" />
                <div className="spine-foil-line top-foil" style={{ borderColor: book.accentColor || 'rgba(255,255,255,0.3)' }} />
                <span 
                  className="spine-title-vertical"
                  style={{ color: book.accentColor || '#ffffff' }}
                >
                  {book.title}
                </span>
                <div className="spine-foil-line bottom-foil" style={{ borderColor: book.accentColor || 'rgba(255,255,255,0.3)' }} />
                <div className="spine-shadow-crease" />
              </div>
            );
          })}

        </div>

        {/* 3D Wooden Plank Shelf 2 */}
        <div className="wooden-shelf-plank">
          <div className="wooden-shelf-top-surface" />
          <div className="wooden-shelf-front-bevel" />
          <div className="wooden-shelf-cast-shadow" />
        </div>
      </div>

      {/* ========================================================
          TACTILE BOOK INSPECTOR MODAL (Portaled to document.body)
          ======================================================== */}
      {inspectedBook && typeof document !== 'undefined' && createPortal(
        <div className="book-inspector-backdrop" onClick={closeInspection}>
          <div 
            className="book-inspector-card"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            {/* Header / Category Badge */}
            <div className="inspector-top-row">
              <span className="inspector-category-pill" style={{ borderColor: inspectedBook.color, color: inspectedBook.color }}>
                {inspectedBook.category}
              </span>
              <button 
                className="inspector-close-btn"
                onClick={closeInspection}
                aria-label="Close Book Inspector"
              >
                <X size={18} />
              </button>
            </div>

            {/* Book Representation Artwork */}
            <div className="inspector-book-preview-container">
              <div 
                className="inspector-3d-book"
                style={{ backgroundColor: inspectedBook.color }}
              >
                <div className="inspector-3d-spine-edge" />
                <div className="inspector-3d-content">
                  <span className="inspector-3d-title">{inspectedBook.title}</span>
                  <span className="inspector-3d-author">{inspectedBook.author}</span>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="inspector-content-details">
              <h3 className="inspector-book-title">{inspectedBook.title}</h3>
              <p className="inspector-book-author">by {inspectedBook.author}</p>

              {/* Takeaway */}
              <div className="inspector-section-block">
                <span className="inspector-section-title">WHY IT'S ON MY SHELF</span>
                <p className="inspector-takeaway-text">{inspectedBook.takeaway}</p>
              </div>

              {/* Quote */}
              <div className="inspector-quote-block">
                <Quote size={16} className="inspector-quote-icon" />
                <p className="inspector-quote-text">"{inspectedBook.quote}"</p>
              </div>

              <div className="inspector-footer-action">
                <button 
                  className="inspector-put-back-btn"
                  onClick={closeInspection}
                >
                  Return to Shelf
                </button>
              </div>
            </div>

          </div>
        </div>,
        document.body
      )}

    </div>
  );
};
