"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight } from "lucide-react";
import { useEffect, useRef } from "react";

const HERO_FRAME_COUNT = 120;
const HERO_FRAME_WIDTH = 1280;
const HERO_FRAME_HEIGHT = 720;
const FRAME_SRC = (index: number) =>
  `/hero-sequence/1_png_zip/ezgif-frame-${String(index).padStart(3, "0")}.png`;

type FrameState = {
  frame: number;
};

export function HeroSequence() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameState = useRef<FrameState>({ frame: 0 });
  const imagesRef = useRef<(HTMLImageElement | null)[]>(Array(HERO_FRAME_COUNT).fill(null));
  const loadedRef = useRef<boolean[]>(Array(HERO_FRAME_COUNT).fill(false));
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const canvas = canvasRef.current;

    if (!section || !canvas) {
      return;
    }

    const context = canvas.getContext("2d", { alpha: false });

    if (!context) {
      return;
    }

    const scheduleDraw = () => {
      if (rafRef.current !== null) {
        return;
      }

      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        drawFrame(frameState.current.frame);
      });
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(frameState.current.frame);
    };

    const drawImageCover = (image: CanvasImageSource, alpha = 1) => {
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const scale = Math.max(
        viewportWidth / HERO_FRAME_WIDTH,
        viewportHeight / HERO_FRAME_HEIGHT,
      );
      const drawWidth = HERO_FRAME_WIDTH * scale;
      const drawHeight = HERO_FRAME_HEIGHT * scale;
      const offsetX = (viewportWidth - drawWidth) / 2;
      const offsetY = (viewportHeight - drawHeight) / 2;

      context.globalAlpha = alpha;
      context.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
      context.globalAlpha = 1;
    };

    const findLoaded = (index: number) => {
      if (loadedRef.current[index] && imagesRef.current[index]) {
        return imagesRef.current[index];
      }

      for (let left = index - 1; left >= 0; left -= 1) {
        if (loadedRef.current[left] && imagesRef.current[left]) {
          return imagesRef.current[left];
        }
      }

      for (let right = index + 1; right < HERO_FRAME_COUNT; right += 1) {
        if (loadedRef.current[right] && imagesRef.current[right]) {
          return imagesRef.current[right];
        }
      }

      return null;
    };

    const drawFrame = (progressFrame: number) => {
      const baseIndex = Math.max(0, Math.min(HERO_FRAME_COUNT - 1, Math.floor(progressFrame)));
      const nextIndex = Math.min(HERO_FRAME_COUNT - 1, baseIndex + 1);
      const blend = progressFrame - baseIndex;
      const baseImage = findLoaded(baseIndex);
      const nextImage = findLoaded(nextIndex);

      context.fillStyle = "#05060A";
      context.fillRect(0, 0, window.innerWidth, window.innerHeight);

      if (baseImage) {
        drawImageCover(baseImage, 1);
      }

      if (nextImage && nextImage !== baseImage && blend > 0) {
        drawImageCover(nextImage, Math.min(blend, 1));
      }
    };

    const loadFrame = (index: number, priority = false) => {
      if (imagesRef.current[index]) {
        return;
      }

      const image = new Image();
      image.decoding = "async";
      if (priority) {
        image.fetchPriority = "high";
      }
      image.src = FRAME_SRC(index + 1);
      image.onload = () => {
        loadedRef.current[index] = true;
        scheduleDraw();
      };
      imagesRef.current[index] = image;
    };

    const preloadFrames = () => {
      for (let index = 0; index < 18; index += 1) {
        loadFrame(index, index < 2);
      }

      const deferLoad = () => {
        for (let index = 18; index < HERO_FRAME_COUNT; index += 1) {
          window.setTimeout(() => loadFrame(index), (index - 18) * 12);
        }
      };

      const hasIdleCallback = typeof window.requestIdleCallback === "function";

      if (hasIdleCallback) {
        const requestIdle = window.requestIdleCallback;
        requestIdle(deferLoad);
      } else {
        globalThis.setTimeout(deferLoad, 180);
      }
    };

    loadFrame(0, true);
    preloadFrames();
    resizeCanvas();

    const tweenTarget = frameState.current;

    const tween = gsap.to(tweenTarget, {
      frame: HERO_FRAME_COUNT - 1,
      ease: "none",
      paused: true,
      duration: 1,
      onUpdate: scheduleDraw,
    });

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "+=260%",
      pin: true,
      scrub: 0.45,
      animation: tween,
    });

    window.addEventListener("resize", resizeCanvas);

    return () => {
      trigger.kill();
      tween.kill();
      window.removeEventListener("resize", resizeCanvas);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="dashboard-grid relative min-h-screen overflow-hidden border-b border-white/6"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      <div className="pointer-events-none absolute inset-0 bg-[rgba(8,8,12,0.46)]" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1680px] items-end px-6 pb-18 pt-32 lg:px-8">
        <div className="max-w-[720px]">
          <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.34em] text-[var(--accent-green)]">
            Real-time exploit defense mesh
          </p>
          <h1 className="max-w-[680px] text-[78px] font-semibold leading-[0.92] tracking-[-0.07em] text-[var(--text-primary)]">
            Exploit Detection Before Funds Drain
          </h1>
          <p className="mt-6 max-w-[520px] text-lg leading-8 text-[rgba(232,232,240,0.74)]">
            Sub-400ms autonomous defense for Solana protocols.
          </p>

          <div className="mt-9 flex items-center gap-4">
            <a
              href="#dashboard"
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[rgba(0,255,148,0.24)] bg-[rgba(0,255,148,0.08)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[rgba(0,255,148,0.14)]"
            >
              View Live Feed
              <ArrowDownRight className="h-4 w-4 text-[var(--accent-green)]" />
            </a>
            <a
              href="#architecture"
              className="pointer-events-auto inline-flex items-center rounded-full border border-white/8 bg-[rgba(15,15,26,0.72)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-white/14 hover:bg-[rgba(20,20,34,0.92)]"
            >
              Explore Architecture
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
