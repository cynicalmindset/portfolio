import * as React from 'react';
import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type MouseEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'framer-motion';
import qrcode from 'qrcode-generator';

let bodyScrollLocks = 0;
let bodyOverflowBeforeLock = '';
function lockBodyScroll() {
  if (bodyScrollLocks === 0) {
    bodyOverflowBeforeLock = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }
  bodyScrollLocks += 1;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    bodyScrollLocks -= 1;
    if (bodyScrollLocks === 0) document.body.style.overflow = bodyOverflowBeforeLock;
  };
}

const subscribeToMount = () => () => {};
const getClientMountSnapshot = () => true;
const getServerMountSnapshot = () => false;

const safeUrl = (value: string) => {
  try {
    const u = new URL(value);
    return /^https?:$/.test(u.protocol) ? u.href : '';
  } catch {
    return '';
  }
};

const Svg = ({ children, size = 18, ...props }: { children: ReactNode; size?: number } & React.SVGProps<SVGSVGElement>) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    {children}
  </svg>
);

type IconName = 'share' | 'link' | 'close' | 'more' | 'check' | 'mail' | 'message' | 'download' | 'browser' | 'qr' | 'back' | 'arrow' | 'whatsapp' | 'telegram' | 'x' | 'instagram';

const Icon = ({ name, size = 18 }: { name: IconName; size?: number }) => {
  const paths: Record<Exclude<IconName, 'whatsapp' | 'telegram' | 'x' | 'instagram'>, ReactNode> = {
    share: <><path d="M12 16V3m0 0L8 7m4-4 4 4"/><path d="M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></>,
    link: <><path d="m10 13 4-4"/><path d="M8.5 16.3 6.6 18A3.2 3.2 0 0 1 2 13.4l4.4-4.5A3.2 3.2 0 0 1 11 9"/><path d="M15.5 7.7 17.4 6A3.2 3.2 0 0 1 22 10.6l-4.4 4.5A3.2 3.2 0 0 1 13 15"/></>,
    close: <path d="M6 6l12 12M18 6 6 18"/>,
    more: <><circle cx="5" cy="12" r=".7" fill="currentColor"/><circle cx="12" cy="12" r=".7" fill="currentColor"/><circle cx="19" cy="12" r=".7" fill="currentColor"/></>,
    check: <path d="m5 12 4.5 4.5L19 7"/>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    message: <path d="M20 11.4A8 8 0 0 1 7.2 17.8L3 19l1.3-4.2A8 8 0 1 1 20 11.4Z"/>,
    download: <><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v3h16v-3"/></>,
    browser: <><circle cx="12" cy="12" r="9"/><path d="m15 9-2 4-4 2 2-4 4-2Z"/></>,
    qr: <><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h2m3 0h2m-7 3h4m3 0v4m-7 0h4"/><path d="M5.5 5.5h2M16.5 5.5h2M5.5 16.5h2"/></>,
    back: <path d="m14 5-7 7 7 7"/>,
    arrow: <path d="m9 5 7 7-7 7"/>,
  };
  return <Svg size={size}>{paths[name as keyof typeof paths]}</Svg>;
};

function Brand({ name }: { name: 'whatsapp' | 'telegram' | 'x' | 'instagram' }) {
  if (name === 'whatsapp') {
    return (
      <svg viewBox="0 0 32 32" width="22" height="22" fill="none" aria-hidden="true">
        <path d="M7.4 24.5 4 28l1.2-5A12.1 12.1 0 1 1 10 27a12 12 0 0 1-2.6-2.5Z" stroke="white" strokeWidth="2.2" strokeLinejoin="round"/>
        <path d="M12.1 10.5c-.7-1.4-1.6-.7-2 .1-1.2 2.2 1.5 5.6 3.4 7.4 2.3 2.2 5.8 4.5 7.5 2.7 1 .1 1.6-1.2 1.5-2.3l-2.8-1.3c-.7-.3-1.2 1.2-2 1-2.1-.6-4.2-2.6-4.6-3.5-.5-.9.9-1.3.7-2l-1.1-2.5Z" fill="white"/>
      </svg>
    );
  }
  if (name === 'telegram') {
    return (
      <svg viewBox="0 0 32 32" width="22" height="22" fill="none" aria-hidden="true">
        <path fill="white" d="M27.6 6.2 4.9 15.1c-1.1.5-1 1.1-.1 1.4l5.8 1.8 2.2 6.7c.3.8.6 1 1.1.4l3.4-3.4 5.6 4c1 .6 1.8.3 2-1l3.7-17c.3-1.4-.2-2-1-1.8ZM11.7 17.8 24.6 9c.5-.3 1-.2.5.3L14.5 19.5l-.5 3.2-2.3-4.9Z"/>
      </svg>
    );
  }
  if (name === 'x') {
    return (
      <svg viewBox="0 0 32 32" width="20" height="20" fill="none" aria-hidden="true">
        <path d="M5.5 5.5h4.7l16.3 21h-4.8L5.5 5.5ZM26 5.5 6 26.5" stroke="white" strokeWidth="2"/>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" width="22" height="22" fill="none" aria-hidden="true">
      <rect x="5" y="5" width="22" height="22" rx="7" stroke="white" strokeWidth="2.2"/>
      <circle cx="16" cy="16" r="5.1" stroke="white" strokeWidth="2.2"/>
      <circle cx="23" cy="9.2" r="1.4" fill="white"/>
    </svg>
  );
}

const channels: [IconName, string][] = [
  ['link', 'Copy Link'],
  ['whatsapp', 'WhatsApp'],
  ['telegram', 'Telegram'],
  ['x', 'X'],
  ['instagram', 'Instagram'],
  ['more', 'More'],
];

const sheetTransition = { type: 'spring' as const, stiffness: 410, damping: 34 };

function QrArt({ url, size = 160, onReady }: { url: string; size?: number; onReady?: (svg: string) => void }) {
  const svg = useMemo(() => {
    try {
      if (!url) return '';
      const qr = qrcode(0, 'M');
      qr.addData(url);
      qr.make();
      const cells = qr.getModuleCount();
      const margin = 4;
      const n = cells + margin * 2;
      let rects = '';
      for (let y = 0; y < cells; y++) {
        for (let x = 0; x < cells; x++) {
          if (qr.isDark(y, x)) {
            rects += `<rect x="${x + margin}" y="${y + margin}" width="1" height="1"/>`;
          }
        }
      }
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${n * 10}" height="${n * 10}" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n}v${n}H0z"/><g fill="#111116">${rects}</g></svg>`;
    } catch {
      return '';
    }
  }, [url]);

  useEffect(() => {
    onReady?.(svg);
  }, [svg, onReady]);

  return svg ? (
    <img
      width={size}
      height={size}
      alt="Scannable QR code"
      style={{ display: 'block', borderRadius: 8 }}
      src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`}
    />
  ) : (
    <p role="alert" style={{ fontSize: 12, lineHeight: 1.5 }}>
      Unable to generate QR.
    </p>
  );
}

export interface ShareSheetProps {
  url?: string;
  title?: string;
  buttonText?: string;
  className?: string;
  variant?: 'default' | 'message' | 'compact';
  theme?: 'auto' | 'dark' | 'light';
  initialOpen?: boolean;
  onShare?: (event: { channel: string; url: string; message: string }) => void;
}

export function ShareSheet({
  url = typeof window !== 'undefined' ? window.location.href : 'https://yashgupta.dev',
  title = 'Yash Gupta — Story Portfolio',
  buttonText = 'Share Story',
  className = '',
  variant = 'default',
  theme = 'auto',
  initialOpen = false,
  onShare,
}: ShareSheetProps) {
  const mounted = useSyncExternalStore(subscribeToMount, getClientMountSnapshot, getServerMountSnapshot);
  const [open, setOpen] = useState(initialOpen);
  const [view, setView] = useState<'share' | 'more' | 'qr' | 'copied'>('share');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState('');
  const [qrSvg, setQrSvg] = useState('');
  const returnFocus = useRef<HTMLButtonElement | null>(null);
  const dialog = useRef<HTMLDivElement | null>(null);
  const titleId = useId();
  const reduced = useReducedMotion();

  const link = safeUrl(url) || (typeof window !== 'undefined' ? window.location.href : 'https://yashgupta.dev');
  const canShare = Boolean(link);

  const [siteLight, setSiteLight] = useState(false);
  useEffect(() => {
    const sync = () => setSiteLight(!document.documentElement.classList.contains('dark') && !document.body.classList.contains('dark'));
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    return () => mo.disconnect();
  }, []);

  const resolvedTheme = theme === 'auto' ? (siteLight ? 'light' : 'dark') : theme;
  const isCompact = variant === 'compact';
  const isMessage = variant === 'message';

  const notify = (channel: string) => onShare?.({ channel, url: link, message: message.trim() });
  const close = () => {
    setOpen(false);
    setView('share');
    setFeedback('');
    setTimeout(() => returnFocus.current?.focus(), 50);
  };
  const openDialog = (e: MouseEvent<HTMLButtonElement>) => {
    returnFocus.current = e.currentTarget;
    setOpen(true);
    setView('share');
    setFeedback('');
  };

  useEffect(() => {
    if (!mounted || !open) return;
    const releaseScrollLock = lockBodyScroll();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== 'Tab') return;
      const nodes = dialog.current?.querySelectorAll<HTMLElement>('button:not(:disabled),input:not(:disabled),textarea:not(:disabled),a[href]');
      if (!nodes?.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (!dialog.current?.contains(document.activeElement)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', key);
    return () => {
      releaseScrollLock();
      document.removeEventListener('keydown', key);
    };
  }, [open, mounted]);

  useEffect(() => {
    if (!mounted || !open || dialog.current?.contains(document.activeElement)) return;
    dialog.current?.querySelector<HTMLElement>('button:not(:disabled),input:not(:disabled),textarea:not(:disabled),a[href]')?.focus();
  }, [mounted, open, view]);

  const copy = async (): Promise<boolean> => {
    if (!canShare) return false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(link);
      } else {
        const el = document.createElement('textarea');
        el.value = link;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.append(el);
        el.select();
        try {
          if (!document.execCommand('copy')) throw Error('Clipboard unavailable');
        } finally {
          el.remove();
        }
      }
      notify('copy');
      setFeedback('');
      setView('copied');
      return true;
    } catch {
      setFeedback('Could not copy link to clipboard.');
      setView('share');
      return false;
    }
  };

  const launch = (channel: string) => {
    if (!canShare) return;
    const text = message.trim() || title;
    const q = encodeURIComponent;
    const targets: Record<string, string> = {
      whatsapp: `https://api.whatsapp.com/send?text=${q(`${text} ${link}`)}`,
      telegram: `https://t.me/share/url?url=${q(link)}&text=${q(text)}`,
      x: `https://twitter.com/intent/tweet?url=${q(link)}&text=${q(text)}`,
      mail: `mailto:?subject=${q(title)}&body=${q(`${message.trim() ? `${message.trim()}\n\n` : ''}${link}`)}`,
      sms: `sms:?body=${q(`${message.trim() ? `${message.trim()} ` : ''}${link}`)}`,
    };

    if (channel === 'instagram') {
      if (navigator.share) {
        navigator.share({ title, text: message.trim() || undefined, url: link }).then(() => notify('instagram')).catch(() => setFeedback('Share canceled.'));
      } else {
        copy().then((success) => {
          if (success) {
            setView('share');
            setFeedback('Link copied! You can paste it in Instagram.');
          }
        });
      }
      return;
    }

    const target = targets[channel];
    if (!target) return;
    if (channel === 'mail' || channel === 'sms') {
      window.location.assign(target);
    } else {
      const win = window.open('', '_blank');
      if (!win) {
        setFeedback('Pop-up blocked. Please allow pop-ups to share.');
        return;
      }
      win.opener = null;
      win.location.replace(target);
    }
    notify(channel);
  };

  const download = () => {
    if (!qrSvg) return;
    const blob = new Blob([qrSvg], { type: 'image/svg+xml' });
    const href = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = href;
    a.download = 'yash-portfolio-qr.svg';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
    notify('qr-download');
  };

  const perform = (channel: IconName) => {
    setFeedback('');
    if (channel === 'link') return copy();
    if (channel === 'more') return setView('more');
    launch(channel);
  };

  const moreActions: [IconName, string, () => void][] = [
    ['mail', 'Email', () => launch('mail')],
    ['message', 'Messages', () => launch('sms')],
    ['download', 'Download QR Code', () => { setView('qr'); setFeedback(''); }],
    ['browser', 'Open in New Tab', () => { window.open(link, '_blank'); notify('browser'); }],
    ['qr', 'Show QR Code', () => { setView('qr'); setFeedback(''); }],
  ];

  const controls = channels.map(([name, label]) => (
    <button key={name} type="button" disabled={!canShare && name !== 'more'} className="kss-dest" onClick={() => perform(name)} aria-label={label}>
      <span className={`kss-icon kss-${name}`}>
        {['whatsapp', 'telegram', 'x', 'instagram'].includes(name) ? (
          <Brand name={name as 'whatsapp' | 'telegram' | 'x' | 'instagram'} />
        ) : (
          <Icon name={name} size={19} />
        )}
      </span>
      {!isCompact && <span className="kss-label">{label}</span>}
    </button>
  ));

  const content = mounted && open && createPortal(
    <div className={`kss-root kss-${resolvedTheme}`} data-theme={resolvedTheme}>
      <motion.div
        className="kss-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduced ? 0 : 0.2 }}
        onPointerDown={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      />
      <motion.div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`kss-sheet ${isCompact && canShare && view === 'share' ? `kss-sheet-compact ${feedback ? 'kss-sheet-compact-feedback' : ''}` : ''}`}
        initial={{ opacity: 0, y: reduced ? 0 : 60, scale: reduced ? 1 : 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: reduced ? 0 : 40, scale: 0.98 }}
        transition={reduced ? { duration: 0 } : sheetTransition}
      >
        {isCompact && canShare && view === 'share' ? (
          <>
            <span className="kss-sr" id={titleId}>Share</span>
            <div className="kss-compact-row">{controls}</div>
          </>
        ) : (
          <>
            <div className="kss-handle" aria-hidden="true" />
            {view === 'copied' ? (
              <div className="kss-success">
                <span className="kss-check"><Icon name="check" size={24} /></span>
                <h2 id={titleId}>Link copied!</h2>
                <p>You can now paste and share it anywhere.</p>
                <button type="button" className="kss-done" onClick={close}>Done</button>
              </div>
            ) : (
              <>
                <div className="kss-heading">
                  <div>
                    {view !== 'share' && (
                      <button type="button" className="kss-back" onClick={() => { setView('share'); setFeedback(''); }} aria-label="Back">
                        <Icon name="back" size={16} />
                      </button>
                    )}
                    <h2 id={titleId}>
                      {view === 'more' ? 'More Options' : view === 'qr' ? 'Share via QR' : 'Share Story'}
                    </h2>
                    <p>
                      {view === 'more'
                        ? 'Additional ways to share'
                        : view === 'qr'
                        ? 'Scan the QR code to open on mobile'
                        : isMessage
                        ? 'Add an optional note'
                        : 'Choose where to share this portfolio'}
                    </p>
                  </div>
                  <button type="button" onClick={close} className="kss-close" aria-label="Close share sheet">
                    <Icon name="close" size={16} />
                  </button>
                </div>

                {view === 'share' && (
                  <>
                    {isMessage && (
                      <div className="kss-message">
                        <input
                          value={message}
                          maxLength={206}
                          placeholder="Type a message..."
                          onChange={(e) => setMessage(e.target.value)}
                          aria-label="Optional message"
                        />
                        <span>{message.length}/206</span>
                      </div>
                    )}
                    <div className="kss-grid">{controls}</div>
                  </>
                )}

                {view === 'more' && (
                  <div className="kss-list">
                    {moreActions.map(([icon, label, fn]) => (
                      <button disabled={!canShare} type="button" key={label} onClick={fn}>
                        <Icon name={icon} size={18} />
                        <span>{label}</span>
                        <Icon name="arrow" size={15} />
                      </button>
                    ))}
                  </div>
                )}

                {view === 'qr' && (
                  <div className="kss-qr-wrap">
                    <QrArt url={link} onReady={setQrSvg} />
                    <button type="button" disabled={!qrSvg} className="kss-download" onClick={download}>
                      <Icon name="download" size={16} /> Download QR Code
                    </button>
                  </div>
                )}

                {!canShare && <p className="kss-feedback" role="alert">Provide a valid URL to share.</p>}
              </>
            )}
          </>
        )}
        {feedback && <p className="kss-feedback" role="status">{feedback}</p>}
      </motion.div>
    </div>,
    document.body
  );

  return (
    <div className={`kss-host kss-host-${resolvedTheme} ${className}`}>
      <style>{CSS}</style>
      <button ref={returnFocus} type="button" className="kss-trigger" onClick={openDialog}>
        <Icon name="share" size={16} />
        <span>{buttonText}</span>
      </button>
      {content}
    </div>
  );
}

export default ShareSheet;

const CSS = `
.kss-host { font-family: inherit; display: inline-flex; }
.kss-trigger {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 18px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 9999px;
  background: rgba(18, 20, 26, 0.9);
  color: #f7f8fa;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
  transition: all 0.2s ease;
}
.kss-trigger:hover {
  background: #ffffff;
  color: #0b0c10;
  border-color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
}
.kss-root {
  --s-bg: #14161d;
  --s-elev: #1c202a;
  --s-line: rgba(255, 255, 255, 0.1);
  --s-text: #f5f6f8;
  --s-muted: #94a3b8;
  --s-icon: #232834;
  position: fixed;
  inset: 0;
  z-index: 99999;
  font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
  color: var(--s-text);
}
.kss-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(8, 9, 13, 0.75);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}
.kss-sheet {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: min(390px, calc(100vw - 32px));
  max-height: min(560px, calc(100dvh - 32px));
  overflow-y: auto;
  background: var(--s-bg);
  border: 1px solid var(--s-line);
  border-radius: 24px;
  box-shadow: 0 24px 72px rgba(0, 0, 0, 0.7);
  padding: 0 20px 20px;
}
.kss-handle {
  height: 4px;
  width: 34px;
  border-radius: 99px;
  background: var(--s-muted);
  opacity: 0.4;
  margin: 10px auto 16px;
}
.kss-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}
.kss-heading h2 {
  font-size: 1.05rem;
  font-weight: 700;
  margin: 0;
  color: #ffffff;
}
.kss-heading p {
  margin: 4px 0 0 0;
  font-size: 0.78rem;
  color: var(--s-muted);
}
.kss-close, .kss-back {
  border: none;
  background: var(--s-elev);
  color: #ffffff;
  border-radius: 50%;
  width: 28px;
  height: 28px;
  display: inline-grid;
  place-items: center;
  cursor: pointer;
  transition: background 0.15s ease;
}
.kss-close:hover, .kss-back:hover {
  background: rgba(255, 255, 255, 0.18);
}
.kss-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.kss-dest {
  border: none;
  border-radius: 14px;
  padding: 10px 4px;
  background: var(--s-elev);
  color: var(--s-text);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
}
.kss-dest:hover {
  background: rgba(255, 255, 255, 0.12);
  transform: translateY(-2px);
}
.kss-icon {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--s-icon);
  border: 1px solid var(--s-line);
}
.kss-whatsapp { background: #22c55e; border-color: #16a34a; }
.kss-telegram { background: #0ea5e9; border-color: #0284c7; }
.kss-x { background: #000000; border-color: rgba(255, 255, 255, 0.2); }
.kss-instagram { background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%); border: none; }
.kss-label { font-size: 0.72rem; font-weight: 500; }
.kss-success { text-align: center; padding: 20px 0 8px; }
.kss-check {
  margin: 0 auto 12px;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #22c55e;
  color: #ffffff;
}
.kss-done, .kss-download {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  background: #fde047;
  color: #000000;
  border: none;
  border-radius: 9999px;
  height: 38px;
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
  margin-top: 14px;
  transition: transform 0.15s ease;
}
.kss-done:hover, .kss-download:hover { transform: scale(1.02); }
.kss-list { background: var(--s-elev); border-radius: 12px; overflow: hidden; }
.kss-list button {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 11px 14px;
  background: transparent;
  color: var(--s-text);
  border: none;
  border-bottom: 1px solid var(--s-line);
  cursor: pointer;
  font-size: 0.82rem;
}
.kss-list button:last-child { border-bottom: none; }
.kss-list button:hover { background: rgba(255, 255, 255, 0.08); }
.kss-list button span { flex: 1; text-align: left; }
.kss-qr-wrap { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 12px 0; }
.kss-qr-wrap img { background: #ffffff; padding: 8px; border-radius: 10px; }
.kss-feedback { font-size: 0.76rem; color: #f87171; text-align: center; margin-top: 10px; }
`;
