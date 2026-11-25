import { useEffect, useState } from 'react';
import { PawPrint } from 'lucide-react';

type PetController = { destroy: () => void };
type DeskSprite = {
  start: (options: { skin: 'cat'; desk: false; roam: true }) => PetController;
};

let widget: Promise<DeskSprite> | undefined;

function loadDeskSprite() {
  // Upstream MIT widget, pinned to welltilln/desksprite@43c7437672ea589a0f184284f0900299be004e67.
  widget ??= new Promise<DeskSprite>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${import.meta.env.BASE_URL}vendor/desksprite/desksprite.js`;
    script.onload = () => {
      const library = (window as Window & { DeskSprite?: DeskSprite }).DeskSprite;
      if (library) resolve(library);
      else reject(new Error('DeskSprite could not start'));
    };
    script.onerror = () => {
      script.remove();
      reject(new Error('DeskSprite could not load'));
    };
    document.head.append(script);
  });
  return widget;
}

export function PortfolioExtras() {
  const [petEnabled, setPetEnabled] = useState(() =>
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [petUnavailable, setPetUnavailable] = useState(false);
  const [countUnavailable, setCountUnavailable] = useState(false);
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
  const counterKey = import.meta.env.DEV || local ? 'elbaf.vercel.app/portfolio-v6-preview' : window.location.hostname;
  const counterLabel = import.meta.env.DEV || local ? 'Preview views' : 'Portfolio views';

  useEffect(() => {
    if (!petEnabled) return;

    let active = true;
    let pet: PetController | undefined;
    loadDeskSprite().then((library) => {
      if (active) pet = library.start({ skin: 'cat', desk: false, roam: true });
    }).catch(() => {
      if (active) setPetUnavailable(true);
    });

    return () => {
      active = false;
      pet?.destroy();
    };
  }, [petEnabled]);

  return (
    <div className="p6-extras">
      {countUnavailable ? (
        <span className="p6-label">View count unavailable</span>
      ) : (
        <img
          src={`https://hits.sh/${counterKey}.svg?style=flat-square&label=${encodeURIComponent(counterLabel)}&color=ff681e&labelColor=343632`}
          alt={counterLabel}
          height="20"
          referrerPolicy="no-referrer"
          onError={() => setCountUnavailable(true)}
        />
      )}
      {!petUnavailable && (
        <button className="p6-icon-link" type="button" aria-pressed={petEnabled}
          onClick={() => setPetEnabled((enabled) => !enabled)}>
          <PawPrint aria-hidden="true" /> {petEnabled ? 'Hide cat' : 'Show cat'}
        </button>
      )}
    </div>
  );
}
