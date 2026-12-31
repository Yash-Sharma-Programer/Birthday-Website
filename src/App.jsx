import { useEffect, useRef, useState } from 'react';

const memories = [
  { src: '/images/bharti-memory-01.webp', label: 'A little sparkle', note: 'That day, that look, that smile.' },
  { src: '/images/bharti-memory-02.webp', label: 'Main character energy', note: 'A whole mood in one frame.' },
  { src: '/images/bharti-memory-03.webp', label: 'Pretty little moments', note: 'Some moments deserve their own frame.' },
  { src: '/images/bharti-memory-04.webp', label: 'A favourite view', note: 'The kind of memory that stays.' },
];

function Sparkle({ className = '' }) {
  return <span aria-hidden="true" className={`sparkle ${className}`}>✳</span>;
}

function HeaderMark({ dark = false }) {
  return (
    <div className={`header-mark ${dark ? 'dark' : ''}`}>
      <span className="mark-dot" /> A LITTLE BIRTHDAY STORY <span className="mark-dot" />
    </div>
  );
}

function SilkPage({ onContinue }) {
  const [lifted, setLifted] = useState(false);
  const [revealReady, setRevealReady] = useState(false);

  useEffect(() => {
    if (!lifted) return undefined;
    const timer = window.setTimeout(() => setRevealReady(true), 2950);
    return () => window.clearTimeout(timer);
  }, [lifted]);

  return (
    <main className="screen silk-screen">
      <div className="silk-grain" />
      <HeaderMark />
      <div className="silk-copy">
        <p className="eyebrow">A portrait, a thousand memories</p>
        <h1>For the one<br /><em>and only</em> Bharti.</h1>
        <p className="silk-subtitle">A little something, made just for you.</p>
      </div>

      <div className={`silk-stage ${lifted ? 'is-lifted' : ''}`}>
        <div className="portrait-mat">
          <div className="portrait-topline"><span>THE ORIGINAL</span><span>01 / 03</span></div>
          <img src="/images/bharti-portrait.webp" alt="Hand-drawn pencil portrait of Bharti" />
          <div className="portrait-caption">A face that deserves to be remembered.</div>
        </div>
        <div className="silk-curtain silk-left"><div className="silk-folds" /></div>
        <div className="silk-curtain silk-right"><div className="silk-folds" /></div>
        <div className="silk-bottom" />
        <Sparkle className="silk-sparkle one" />
        <Sparkle className="silk-sparkle two" />
        {!lifted && <div className="silk-center-seal" aria-hidden="true">B</div>}
      </div>

      <div className="silk-actions">
        {!lifted ? (
          <button className="button button-light" onClick={() => setLifted(true)}>
            <span>Reveal the portrait</span><span className="button-arrow">↗</span>
          </button>
        ) : !revealReady ? (
          <button className="button button-light reveal-pending" disabled>
            <span>Unfolding the silk…</span><span className="button-arrow">✧</span>
          </button>
        ) : (
          <button className="button button-light reveal-in" onClick={onContinue}>
            <span>Open your birthday surprise</span><span className="button-arrow">↗</span>
          </button>
        )}
        <p className="microcopy">TAKE YOUR TIME · THIS IS YOUR MOMENT</p>
      </div>
      <div className="side-note">MADE WITH A LITTLE EXTRA LOVE</div>
    </main>
  );
}

function CakeTier({ tier }) {
  return (
    <div className={`cake-tier cake-tier-${tier}`}>
      <div className="tier-side" />
      <div className="tier-top" />
      <div className="tier-bottom-rim" />
      <div className="tier-decoration tier-decoration-one" />
      <div className="tier-decoration tier-decoration-two" />
      <div className="tier-drips"><i /><i /><i /><i /><i /></div>
      <div className="tier-flowers" aria-hidden="true"><i>✿</i><i>✧</i><i>✿</i></div>
    </div>
  );
}

function CakeLayers() {
  return (
    <div className="cake-layers">
      <CakeTier tier="bottom" />
      <CakeTier tier="middle" />
      <CakeTier tier="top" />
      <div className="top-candles" aria-hidden="true">
        <span className="candle"><i /></span>
        <span className="candle"><i /></span>
        <span className="candle"><i /></span>
      </div>
    </div>
  );
}

function CakeArtwork({ cut }) {
  return (
    <div className={`cake-assembly ${cut ? 'cake-is-cut' : ''}`} aria-label="A three-tier lavender, cream and sage birthday cake">
      <div className="cake-shadow" />
      <div className="cake-plate"><span /></div>
      <div className="cake-half cake-half-left"><CakeLayers /></div>
      <div className="cake-half cake-half-right"><CakeLayers /></div>
      <div className="cake-cut-face" aria-hidden="true" />
      <div className="cake-cut-line" />
      <div className="knife" aria-hidden="true"><span className="knife-blade" /><span className="knife-handle" /></div>
      <div className="cake-confetti" aria-hidden="true">✦　·　✧　·　✦</div>
    </div>
  );
}

function BirthdayCard({ open, flipped, onOpen, onFlip, onClose, onPhoto }) {
  return (
    <div className={`birthday-card-wrap ${open ? 'card-open' : ''} ${flipped ? 'flipped' : ''}`}>
      {!open ? (
        <button className="card-teaser" onClick={onOpen} aria-label="Open your birthday card">
          <span className="teaser-sparkle">✧</span>
          <span className="teaser-title">A little<br />wish for you</span>
          <span className="teaser-open">OPEN ME ↗</span>
        </button>
      ) : (
        <>
          <div className="birthday-card-inner">
            <section className="birthday-card-face card-front">
              <button type="button" className="card-close" onClick={(event) => { event.preventDefault(); event.stopPropagation(); onClose(); }} aria-label="Close birthday card">×</button>
              <div className="card-border" />
              <span className="card-corner card-corner-one">✧</span>
              <span className="card-corner card-corner-two">✧</span>
              <p className="card-kicker">A DAY AS LOVELY AS YOU</p>
              <div className="card-flower">✿</div>
              <h2>Happy Birthday<br /><em>Bharti Ji</em></h2>
              <p className="card-small">May this year be soft, golden & full of wonder.</p>
              <button className="card-button" onClick={onFlip}>Flip to see your photos <span>↗</span></button>
              <p className="card-signoff">A little celebration, made just for you</p>
            </section>
            <section className="birthday-card-face card-back">
              <button type="button" className="card-close" onClick={(event) => { event.preventDefault(); event.stopPropagation(); onClose(); }} aria-label="Close birthday card">×</button>
              <div className="back-heading">
                <div><span className="back-kicker">THE LITTLE PHOTO ALBUM</span><strong>Four lovely moments</strong></div>
                <button onClick={onFlip}>Flip it back ↶</button>
              </div>
              <div className="memory-grid">
                {memories.map((memory, index) => (
                  <button
                    type="button"
                    className={`memory-tile memory-tile-${index + 1}`}
                    key={memory.src}
                    onClick={(event) => { event.preventDefault(); event.stopPropagation(); onPhoto(memory); }}
                    aria-label={`Open photo: ${memory.label}`}
                  >
                    <span className="memory-image"><img src={memory.src} alt={memory.label} draggable="false" /></span>
                    <span className="memory-caption">{memory.label}</span>
                    <span className="memory-zoom" aria-hidden="true">↗</span>
                  </button>
                ))}
              </div>
              <p className="back-note">Tap any photo to make it bigger ✧</p>
            </section>
          </div>
        </>
      )}
    </div>
  );
}

function PhotoLightbox({ photo, onClose }) {
  useEffect(() => {
    if (!photo) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.classList.add('modal-open');
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('modal-open');
    };
  }, [photo, onClose]);

  if (!photo) return null;

  return (
    <div className="photo-lightbox" role="dialog" aria-modal="true" aria-label={photo.label} onClick={onClose}>
      <button className="lightbox-close" onClick={onClose} aria-label="Close photo">×</button>
      <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
        <img src={photo.src} alt={photo.label} />
        <div className="lightbox-caption"><strong>{photo.label}</strong><span>{photo.note}</span></div>
      </div>
    </div>
  );
}

function CakePage({ onHighlights }) {
  const [cut, setCut] = useState(false);
  const [cutDone, setCutDone] = useState(false);
  const [cardOpen, setCardOpen] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [burnFinished, setBurnFinished] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setBurnFinished(true), 1750);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!cut) return undefined;
    const timer = window.setTimeout(() => setCutDone(true), 2350);
    return () => window.clearTimeout(timer);
  }, [cut]);

  useEffect(() => {
    if (!cardOpen || lightboxPhoto) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setCardOpen(false);
        setFlipped(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cardOpen, lightboxPhoto]);

  return (
    <main className="screen cake-screen">
      <div className="cake-paper-grain" />
      <HeaderMark dark />
      <div className="cake-heading">
        <p className="eyebrow">A wish wrapped in a little magic</p>
        <h1>Make a wish, <em>Bharti Ji.</em></h1>
        <p>There is a little surprise sitting right on top of your cake.</p>
      </div>

      <div className="cake-stage">
        <div className="cake-halo" />
        <CakeArtwork cut={cut} />
        <BirthdayCard
          open={cardOpen}
          flipped={flipped}
          onOpen={() => setCardOpen(true)}
          onFlip={() => setFlipped((value) => !value)}
          onClose={() => { setCardOpen(false); setFlipped(false); }}
          onPhoto={setLightboxPhoto}
        />
        <Sparkle className="cake-sparkle sparkle-a" />
        <Sparkle className="cake-sparkle sparkle-b" />
        {!cut && <div className="cut-hint">Your cake is waiting for its first slice <span>↓</span></div>}
      </div>

      <div className="cake-actions">
        {!cut ? (
          <button className="button button-dark cut-button" onClick={() => setCut(true)}>
            <span className="knife-symbol" aria-hidden="true"><i className="knife-icon-blade" /><i className="knife-icon-handle" /></span><span>Cut the cake</span><span className="button-arrow">↘</span>
          </button>
        ) : !cutDone ? (
          <p className="cutting-note">One sweet slice coming right up…</p>
        ) : (
          <div className="cake-unlocked">
            <p className="unlocked-note">THE WISH IS OUT IN THE WORLD ✧</p>
            <button className="button button-dark" onClick={onHighlights}><span>Highlights</span><span className="button-arrow">↗</span></button>
          </div>
        )}
        <p className="microcopy">{flipped ? 'A LITTLE PHOTO ALBUM, JUST FOR YOU' : 'OPEN THE LITTLE CARD BEFORE YOU CUT THE CAKE'}</p>
      </div>

      {!burnFinished && <div className="paper-burn" aria-hidden="true"><div className="burn-message">A little sweetness is on its way…</div><div className="burn-edge" /></div>}
      <PhotoLightbox photo={lightboxPhoto} onClose={() => setLightboxPhoto(null)} />
    </main>
  );
}

function HighlightsPage({ onRestart }) {
  const stageRef = useRef(null);
  const [light, setLight] = useState({ x: 50, y: 50 });
  const [hasMoved, setHasMoved] = useState(false);

  const moveLight = (event) => {
    const bounds = stageRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const x = Math.max(0, Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100));
    const y = Math.max(0, Math.min(100, ((event.clientY - bounds.top) / bounds.height) * 100));
    setLight({ x, y });
    setHasMoved(true);
  };

  return (
    <main className="screen highlights-screen">
      <div className="highlight-grain" />
      <HeaderMark />
      <div className="highlights-heading">
        <p className="eyebrow">The little things are the big things</p>
        <h1>Made of <em>memories.</em></h1>
        <p>Move the light around. There are lovely little details waiting to be found.</p>
      </div>
      <div
        className="flash-stage"
        ref={stageRef}
        onPointerMove={moveLight}
        onPointerDown={moveLight}
        style={{ '--flash-x': `${light.x}%`, '--flash-y': `${light.y}%` }}
        role="img"
        aria-label="A friendship scrapbook revealed by a moving circle of light"
      >
        <div className="flash-image-wrap">
          <img src="/images/friendship-scrapbook.webp" alt="A handmade friendship scrapbook filled with photographs and notes" />
          <div className="flash-glow" />
          <div className="flash-darkness" />
        </div>
        <div className="flash-instruction"><span className="flash-icon">◉</span><span>{hasMoved ? 'Keep exploring the memories' : 'Touch & move to shine your light'}</span></div>
        <div className="flash-corner flash-corner-one">BHARTI · ALWAYS</div>
        <div className="flash-corner flash-corner-two">A LITTLE MEMORY BOOK</div>
      </div>
      <div className="closing-line">
        <span className="closing-star">✳</span>
        <p>May life keep giving you a thousand reasons to smile.</p>
        <span className="closing-script">Happy Birthday, Bharti Ji</span>
      </div>
      <button className="restart-button" onClick={onRestart}>↶ &nbsp; Experience it again</button>
      <div className="side-note">THE END IS JUST ANOTHER BEGINNING</div>
    </main>
  );
}

export default function App() {
  const [page, setPage] = useState(0);

  useEffect(() => {
    document.body.dataset.page = String(page);
  }, [page]);

  return (
    <div className="app-shell">
      <div className="page-progress" aria-label={`Page ${page + 1} of 3`}>
        {[0, 1, 2].map((number) => <span key={number} className={number <= page ? 'active' : ''} />)}
      </div>
      {page === 0 && <SilkPage onContinue={() => setPage(1)} />}
      {page === 1 && <CakePage onHighlights={() => setPage(2)} />}
      {page === 2 && <HighlightsPage onRestart={() => setPage(0)} />}
    </div>
  );
}
