import React, { useCallback, useEffect, useRef, ReactNode } from 'react';
import './ScrollExpand.css';

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
};

export interface ScrollExpandProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  src?: string;
  mediaType?: 'image' | 'video' | 'custom';
  customMedia?: ReactNode;
  poster?: string;
  alt?: string;
  title?: ReactNode;
  topBanner?: ReactNode;
  scrollHint?: ReactNode;
  startWidth?: number;
  startHeight?: number;
  startRadius?: number;
  endRadius?: number;
  mediaZoom?: number;
  scrollDistance?: number;
  holdDistance?: number;
  smoothing?: number;
  overlayScrim?: number;
  useWindowScroll?: boolean;
  enabled?: boolean;
  enableIntroAnimation?: boolean;
  children?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const ScrollExpand: React.FC<ScrollExpandProps> = ({
  src = '',
  mediaType = 'image',
  customMedia,
  poster = '',
  alt = '',
  title = '',
  topBanner = '',
  scrollHint = '',
  startWidth = 42,
  startHeight = 58,
  startRadius = 24,
  endRadius = 0,
  mediaZoom = 1.35,
  scrollDistance = 1.2,
  holdDistance = 0.35,
  smoothing = 0.1,
  overlayScrim = 0.45,
  useWindowScroll = false,
  enabled = true,
  enableIntroAnimation = true,
  children,
  className = '',
  style,
  ...rest
}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const mediaRef = useRef<HTMLImageElement | HTMLVideoElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLDivElement | null>(null);
  const topBannerRef = useRef<HTMLDivElement | null>(null);
  const introProgressRef = useRef<number>(enableIntroAnimation ? 0 : 1);

  const propsRef = useRef({
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
    overlayScrim,
    useWindowScroll,
    enabled,
    enableIntroAnimation
  });

  propsRef.current = {
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
    overlayScrim,
    useWindowScroll,
    enabled,
    enableIntroAnimation
  };

  const applyProgress = useCallback((p: number) => {
    const frame = frameRef.current;
    const media = mediaRef.current;
    if (!frame || !media) return;
    const c = propsRef.current;
    const intro = introProgressRef.current;

    const e = smoothstep(0, 1, p);

    // Dynamic start size scaled smoothly during mount intro
    const initialWidth = c.startWidth * (0.4 + 0.6 * intro);
    const initialHeight = c.startHeight * (0.4 + 0.6 * intro);
    const initialRadius = c.startRadius * (1.3 - 0.3 * intro);

    const w = initialWidth + (100 - initialWidth) * e;
    const h = initialHeight + (100 - initialHeight) * e;
    const ix = Math.max(0, (100 - w) / 2);
    const iy = Math.max(0, (100 - h) / 2);
    const r = initialRadius + (c.endRadius - initialRadius) * e;
    frame.style.clipPath = `inset(${iy}% ${ix}% ${iy}% ${ix}% round ${r}px)`;

    const baseZoom = c.mediaZoom * (1.15 - 0.15 * intro);
    media.style.transform = `scale(${baseZoom + (1 - baseZoom) * e})`;

    if (scrimRef.current) scrimRef.current.style.opacity = `${c.overlayScrim * e}`;

    if (titleRef.current) {
      const out = smoothstep(0.4, 0.88, p);
      const titleIntro = intro;
      const titleOpacity = (1 - out) * titleIntro;
      const titleY = -28 * out + (1 - titleIntro) * 14;
      const titleScale = (1 + 0.06 * out) * (0.92 + 0.08 * titleIntro);
      titleRef.current.style.opacity = `${titleOpacity}`;
      titleRef.current.style.transform = `translate3d(0, ${titleY}px, 0) scale(${titleScale})`;
      titleRef.current.style.pointerEvents = out > 0.6 || titleIntro < 0.5 ? 'none' : 'auto';
    }

    if (topBannerRef.current) {
      const gone = smoothstep(0, 0.12, p);
      const bannerIntro = Math.max(0, (intro - 0.2) / 0.8);
      topBannerRef.current.style.opacity = `${(1 - gone) * bannerIntro}`;
      topBannerRef.current.style.transform = `translate3d(0, ${-8 * gone + (1 - bannerIntro) * -10}px, 0)`;
      topBannerRef.current.style.pointerEvents = gone > 0.5 || bannerIntro < 0.5 ? 'none' : 'auto';
    }

    if (hintRef.current) {
      const gone = smoothstep(0, 0.12, p);
      const hintIntro = Math.max(0, (intro - 0.4) / 0.6);
      hintRef.current.style.opacity = `${(1 - gone) * hintIntro}`;
      hintRef.current.style.transform = `translate3d(0, ${8 * gone + (1 - hintIntro) * 10}px, 0)`;
      hintRef.current.style.pointerEvents = gone > 0.5 || hintIntro < 0.5 ? 'none' : 'auto';
    }

    if (overlayRef.current) {
      const inn = smoothstep(0.68, 1, p);
      overlayRef.current.style.opacity = `${inn}`;
      overlayRef.current.style.transform = `translate3d(0, ${18 * (1 - inn)}px, 0)`;
      overlayRef.current.style.pointerEvents = inn > 0.2 ? 'auto' : 'none';
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!root || !track || !stage) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let raf = 0;
    let resizeRaf = 0;
    let current = 0;
    let target = 0;
    let stageH = 0;
    let lastStageH = -1;
    let lastTrackH = -1;
    let lastWidth = -1;
    let running = false;

    const measure = () => {
      const c = propsRef.current;
      stageH = c.useWindowScroll ? window.innerHeight : root.clientHeight;
      if (stageH <= 0) return;

      const trackH = stageH * (1 + Math.max(0, c.scrollDistance) + Math.max(0, c.holdDistance));
      const w = root.clientWidth || stageH;

      if (stageH !== lastStageH) {
        lastStageH = stageH;
        stage.style.height = `${stageH}px`;
      }
      if (trackH !== lastTrackH) {
        lastTrackH = trackH;
        track.style.height = `${trackH}px`;
      }
      if (w !== lastWidth) {
        lastWidth = w;
        stage.style.setProperty('--se-title-size', `${clamp(w * 0.075, 20, 84)}px`);
      }
    };

    const readProgress = () => {
      const c = propsRef.current;
      if (!c.enabled) return 1;
      const span = stageH * Math.max(0.01, c.scrollDistance);
      if (c.useWindowScroll) {
        const top = track.getBoundingClientRect().top;
        return clamp(-top / span, 0, 1);
      }
      return clamp(root.scrollTop / span, 0, 1);
    };

    const tick = () => {
      const c = propsRef.current;
      const k = c.smoothing <= 0 ? 1 : 1 - Math.exp(-1 / (60 * c.smoothing));
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.0004) {
        current = target;
        running = false;
      }
      applyProgress(current);
      raf = running ? requestAnimationFrame(tick) : 0;
    };

    const kick = () => {
      if (running) return;
      running = true;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = readProgress();
      if (propsRef.current.smoothing <= 0 || reduceMotion) {
        current = target;
        applyProgress(current);
        return;
      }
      kick();
    };

    const onResize = () => {
      measure();
      target = readProgress();
      current = target;
      applyProgress(current);
    };

    const scheduleResize = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        onResize();
      });
    };

    measure();
    target = readProgress();
    current = target;
    applyProgress(current);

    const scroller = useWindowScroll ? window : root;
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', scheduleResize);
    const ro = new ResizeObserver(scheduleResize);
    ro.observe(root);

    // Smooth intro scale up and blur reveal animation on mount
    let introStartTime: number | null = null;
    let introRaf = 0;
    const introDuration = 1400; // ms

    if (propsRef.current.enableIntroAnimation && !reduceMotion) {
      introProgressRef.current = 0;
      const stepIntro = (time: number) => {
        if (introStartTime === null) introStartTime = time;
        const elapsed = time - introStartTime;
        const progress = Math.min(1, elapsed / introDuration);
        // Silky smooth cubic bezier ease-out
        const eased = 1 - Math.pow(1 - progress, 3);
        introProgressRef.current = eased;
        applyProgress(current);

        if (progress < 1) {
          introRaf = requestAnimationFrame(stepIntro);
        } else {
          introProgressRef.current = 1;
          applyProgress(current);
        }
      };
      introRaf = requestAnimationFrame(stepIntro);
    } else {
      introProgressRef.current = 1;
      applyProgress(current);
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      if (introRaf) cancelAnimationFrame(introRaf);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', scheduleResize);
      ro.disconnect();
    };
  }, [applyProgress, useWindowScroll]);

  const media =
    mediaType === 'custom' ? (
      <div
        ref={mediaRef as React.RefObject<HTMLDivElement>}
        className="scroll-expand__media w-full h-full overflow-hidden bg-black"
      >
        {customMedia}
      </div>
    ) : mediaType === 'video' ? (
      <video
        ref={mediaRef as React.RefObject<HTMLVideoElement>}
        className="scroll-expand__media"
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
      />
    ) : (
      <img
        ref={mediaRef as React.RefObject<HTMLImageElement>}
        className="scroll-expand__media"
        src={src}
        alt={alt}
        draggable={false}
      />
    );

  return (
    <div
      ref={rootRef}
      className={`scroll-expand ${useWindowScroll ? '' : 'scroll-expand--scroller'} ${className}`.trim()}
      style={style}
      {...rest}
    >
      <div ref={trackRef} className="scroll-expand__track">
        <div ref={stageRef} className="scroll-expand__stage">
          <div ref={frameRef} className="scroll-expand__frame">
            {media}
            <div ref={scrimRef} className="scroll-expand__scrim" />
            {children ? (
              <div ref={overlayRef} className="scroll-expand__overlay">
                {children}
              </div>
            ) : null}
          </div>
          {topBanner ? (
            <div ref={topBannerRef} className="scroll-expand__top-banner">
              {topBanner}
            </div>
          ) : null}
          {title ? (
            <div ref={titleRef} className="scroll-expand__title">
              {title}
            </div>
          ) : null}
          {scrollHint ? (
            <div ref={hintRef} className="scroll-expand__hint">
              {scrollHint}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ScrollExpand;
