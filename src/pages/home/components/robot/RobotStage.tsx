import { useEffect, useRef, useState } from 'react';
import poster from '@/assets/photos/robot-arm-poster.webp';
import type { RobotScene } from './robotScene';
import { canRunLiveScene } from '@/utils/motion';

const MODEL_URL = `${__BASE_PATH__.replace(/\/$/, '')}/models/franka-fr3/fr3.glb`;

/**
 * Signature experience 1, "the robot at work". The still image renders first and stays if
 * anything rules out the live scene, including a failed download or a lost WebGL context.
 */
export default function RobotStage() {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [live, setLive] = useState(false);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const sceneRef = useRef<RobotScene | null>(null);

  useEffect(() => {
    const queries = ['(min-width: 1024px)', '(prefers-reduced-motion: reduce)'].map((q) => window.matchMedia(q));
    let timer = 0;
    const update = () => setEnabled(canRunLiveScene());
    // Let text and the poster paint, and the page finish loading, before fetching 3D.
    const start = () => (timer = window.setTimeout(update, 300));
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    queries.forEach((q) => q.addEventListener('change', update));
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('load', start);
      queries.forEach((q) => q.removeEventListener('change', update));
    };
  }, []);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!enabled || !box || !canvas) return;
    let cancelled = false;
    const fail = () => {
      setLive(false);
      setEnabled(false);
    };
    const resize = new ResizeObserver(() => sceneRef.current?.resize(box.clientWidth, box.clientHeight));
    const onPointer = (e: PointerEvent) => sceneRef.current?.setPointer((e.clientX / window.innerWidth) * 2 - 1);
    canvas.addEventListener('webglcontextlost', fail);

    import('./robotScene')
      .then(({ createRobotScene }) => createRobotScene(canvas, { modelUrl: MODEL_URL, onTooSlow: fail }))
      .then((scene) => {
        if (cancelled) return scene.dispose();
        sceneRef.current = scene;
        scene.resize(box.clientWidth, box.clientHeight);
        resize.observe(box);
        window.addEventListener('pointermove', onPointer, { passive: true });
        setLive(true);
      })
      .catch(fail);

    return () => {
      cancelled = true;
      resize.disconnect();
      window.removeEventListener('pointermove', onPointer);
      canvas.removeEventListener('webglcontextlost', fail);
      sceneRef.current?.dispose();
      sceneRef.current = null;
      setLive(false);
    };
  }, [enabled]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    sceneRef.current?.setRunning(live && onScreen && !paused);
  }, [live, onScreen, paused]);

  return (
    <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
      <div ref={boxRef} className="relative aspect-square w-full">
        <img
          src={poster}
          alt="3D model of a robot arm moving a yellow block"
          width={720}
          height={720}
          className={`absolute inset-0 h-full w-full object-contain ${live ? 'invisible' : ''}`}
        />
        {enabled && (
          <canvas ref={canvasRef} aria-hidden="true" className={`absolute inset-0 h-full w-full ${live ? '' : 'opacity-0'}`} />
        )}
      </div>
      <p className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-mist">Illustrative 3D model</p>
      {live && (
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? 'Play animation' : 'Pause animation'}
          className="pointer-events-auto absolute bottom-0 right-2 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-ink/60 text-white transition-colors hover:border-spark hover:text-spark"
        >
          <i className={`${paused ? 'ri-play-fill' : 'ri-pause-fill'} text-lg`} aria-hidden="true"></i>
        </button>
      )}
    </div>
  );
}
