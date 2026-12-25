import { useEffect, useRef, useState } from 'react';
import Mark from '@/components/feature/Mark';
import SchoolStage from '@/components/feature/SchoolStage';
import { photo } from '@/pages/testimonials/components/galleryPhotos';
import { motionAllowed } from '@/utils/motion';

// A clip appears as soon as a file with its name is added to src/assets/videos.
const videos = import.meta.glob<string>('../../../assets/videos/*.mp4', { eager: true, import: 'default' });

/**
 * Captions are existing gallery titles. Until a clip arrives, a tile shows a gallery photograph.
 * Show recognisable children only with written parental consent.
 */
const tiles = [
  { file: 'robot-run', caption: 'Robotics Workshop — Object Following Robot', poster: '09' },
  { file: 'ai-class', caption: 'AI Craft Workshop — student sketching AI characters', poster: '13' },
];

function Tile({ tile, paused }: { tile: (typeof tiles)[number]; paused: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [onScreen, setOnScreen] = useState(false);
  const src = videos[`../../../assets/videos/${tile.file}.mp4`];
  const poster = photo(tile.poster);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.25 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (onScreen && !paused) video.play().catch(() => {});
    else video.pause();
  }, [onScreen, paused]);

  return (
    <figure className="overflow-hidden rounded-card border border-line bg-white shadow-soft">
      <div className={`overflow-hidden bg-ink ${src ? 'aspect-video' : 'aspect-[4/3]'}`}>
        {src ? (
          <video ref={ref} src={src} poster={poster.src} muted loop playsInline preload="none" aria-label={tile.caption} className="h-full w-full object-cover" />
        ) : (
          <img src={poster.src} alt={tile.caption} width={poster.width} height={poster.height} loading="lazy" className="h-full w-full object-cover" />
        )}
      </div>
      <figcaption className="flex items-start gap-2.5 px-5 py-4 text-sm font-medium">
        <Mark className="mt-1 h-3.5 w-3.5" />
        {tile.caption}
      </figcaption>
    </figure>
  );
}

/** Signature experience 3. */
export default function StudentsInAction() {
  const hasVideo = Object.keys(videos).length > 0;
  // With reduced motion or data saver the clips wait for the visitor to press play.
  const [paused, setPaused] = useState(false);
  useEffect(() => setPaused(!motionAllowed()), []);

  return (
    <section id="students-in-action" className="border-t border-line bg-white" aria-labelledby="students-title">
      <div className="wrap section">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 lg:mb-14">
          <h2 id="students-title" className="h2 max-w-[22ch]">
            Students build. Robots move. Ideas come alive.
          </h2>
          {hasVideo && (
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              aria-label={paused ? 'Play videos' : 'Pause videos'}
              className="btn btn-outline !h-12 !w-12 !px-0"
            >
              <i className={`${paused ? 'ri-play-fill' : 'ri-pause-fill'} text-lg`} aria-hidden="true"></i>
            </button>
          )}
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {tiles.map((tile) => (
            <Tile key={tile.file} tile={tile} paused={paused} />
          ))}
        </div>
      </div>
      <SchoolStage />
    </section>
  );
}
