import { useEffect, useRef, useState } from 'react';
import { FiPause, FiPlay, FiVolume2, FiVolumeX } from 'react-icons/fi';

interface FacebookPlayer {
  play: () => void;
  pause: () => void;
  mute: () => void;
  unmute: () => void;
  seek: (seconds: number) => void;
  subscribe: (event: string, callback: () => void) => { release: () => void };
}

interface FacebookSdk {
  init: (options: { xfbml: boolean; version: string }) => void;
  XFBML: { parse: (root?: HTMLElement) => void };
  Event: {
    subscribe: (event: string, callback: (msg: ReadyMessage) => void) => void;
    unsubscribe: (event: string, callback: (msg: ReadyMessage) => void) => void;
  };
}

interface ReadyMessage {
  type: string;
  id: string;
  instance: FacebookPlayer;
}

declare global {
  interface Window {
    FB?: FacebookSdk;
    fbAsyncInit?: () => void;
  }
}

let sdkPromise: Promise<FacebookSdk> | null = null;

function loadSdk(): Promise<FacebookSdk> {
  sdkPromise ??= new Promise((resolve, reject) => {
    window.fbAsyncInit = () => {
      window.FB!.init({ xfbml: false, version: 'v23.0' });
      resolve(window.FB!);
    };
    const script = document.createElement('script');
    script.src = 'https://connect.facebook.net/en_US/sdk.js';
    script.async = true;
    script.onerror = () => {
      sdkPromise = null;
      reject(new Error('Facebook SDK failed to load'));
    };
    document.body.appendChild(script);
  });
  return sdkPromise;
}

let nextId = 0;

const buttonClass =
  'flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-background/60 text-lg text-white backdrop-blur-md transition-colors hover:border-accent hover:text-accent';

interface FacebookVideoProps {
  url: string;
  title: string;
}

/** Muted, looping Facebook video that covers its (positioned) parent and plays while on screen. */
export default function FacebookVideo({ url, title }: FacebookVideoProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [player, setPlayer] = useState<FacebookPlayer | null>(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let cancelled = false;
    let sdk: FacebookSdk | null = null;
    let finished: { release: () => void } | null = null;

    // The SDK rewrites this element, so it is created outside React's control.
    const el = document.createElement('div');
    el.id = `fb-video-${nextId++}`;
    el.className = 'fb-video';
    el.dataset.href = url;
    el.dataset.width = '1280';
    el.dataset.showText = 'false';
    host.appendChild(el);

    const onReady = (msg: ReadyMessage) => {
      if (msg.type !== 'video' || msg.id !== el.id) return;
      msg.instance.mute();
      finished = msg.instance.subscribe('finishedPlaying', () => {
        msg.instance.seek(0);
        msg.instance.play();
      });
      setPlayer(msg.instance);
    };

    loadSdk()
      .then((fb) => {
        if (cancelled) return;
        sdk = fb;
        fb.Event.subscribe('xfbml.ready', onReady);
        fb.XFBML.parse(host);
      })
      .catch(() => undefined);

    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(host);

    return () => {
      cancelled = true;
      observer.disconnect();
      finished?.release();
      sdk?.Event.unsubscribe('xfbml.ready', onReady);
      el.remove();
      setPlayer(null);
    };
  }, [url]);

  useEffect(() => {
    if (!player) return;
    if (inView && !paused) player.play();
    else player.pause();
  }, [player, inView, paused]);

  const toggleSound = () => {
    if (!player) return;
    if (muted) player.unmute();
    else player.mute();
    setMuted(!muted);
  };

  return (
    <>
      <div ref={hostRef} role="img" aria-label={title} className="qf-fb-cover" />
      {player && (
        <div className="absolute right-7 top-7 z-10 sm:right-9 sm:top-9 flex gap-2">
          <button
            type="button"
            aria-label={paused ? 'Play video' : 'Pause video'}
            onClick={() => setPaused(!paused)}
            className={buttonClass}
          >
            {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
          </button>
          <button
            type="button"
            aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
            onClick={toggleSound}
            className={buttonClass}
          >
            {muted ? <FiVolumeX aria-hidden="true" /> : <FiVolume2 aria-hidden="true" />}
          </button>
        </div>
      )}
    </>
  );
}