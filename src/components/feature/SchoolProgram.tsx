import { useState } from 'react';
import Mark from './Mark';
import Lightbox from '@/pages/testimonials/components/Lightbox';

// Real photographs from each school, stored in two sizes with all camera data removed.
const files = import.meta.glob<string>('../../assets/photos/{st-annes,arunai}/*.webp', { eager: true, import: 'default' });

export const PROGRAM = '2026–2027 Academic Program';
export const photoUrl = (school: string, file: string) => files[`../../assets/photos/${school}/${file}.webp`];

interface Photo {
  file: string;
  width: number;
  height: number;
  alt: string;
  /** Which part to keep when the thumbnail crops the picture. */
  crop?: string;
}

const photo = (file: string, width: number, height: number, alt: string, crop?: string): Photo => ({ file, width, height, alt, crop });

/** No student is named, in text or in a picture: ID cards are blurred. */
export const schools = [
  {
    id: 'st-annes',
    name: "St. Anne's English High School",
    place: 'Kattukuppam, Pondicherry',
    photos: [
      photo('01', 1600, 739, 'Students assembling robotics kits at their desks while a trainer guides another group'),
      photo('02', 1600, 739, 'Students gathered with a trainer in their classroom, with a robotics kit on the desk'),
      photo('03', 1600, 739, 'A trainer holding a robotics kit and explaining it to the class'),
      photo('04', 1600, 739, 'A trainer explaining an idea to students in the classroom'),
      photo('05', 1200, 1600, 'Students at their desks listening to a trainer', 'object-[50%_62%]'),
      photo('06', 1600, 739, 'Students working at their desks with a trainer in front of the board'),
      photo('07', 1600, 739, 'Students at their desks beside boxes of robotics kits, with a trainer'),
      photo('08', 1600, 739, 'Students seated at a desk with robotics kits'),
      photo('09', 1600, 739, 'Students and a trainer posing with a robotics kit'),
      photo('10', 1600, 901, 'A selfie of a trainer with students in their classroom'),
      photo('11', 1600, 901, 'Two trainers and students standing together in a classroom'),
    ],
  },
  {
    id: 'arunai',
    name: 'Arunai Higher Secondary School',
    place: 'Puducherry',
    photos: [
      photo('01', 1600, 1200, 'Students wiring a small robot car from a kit'),
      photo('02', 1600, 1200, 'Students around a table trying out the robot cars they built', 'object-[50%_30%]'),
      photo('03', 1600, 1200, 'Students working together on a robot car'),
      photo('04', 1600, 739, 'Students opening robotics kits at their desks while a trainer helps'),
      photo('05', 1600, 739, 'A trainer listening to a student answer during a classroom session'),
      photo('06', 1533, 1160, 'A trainer showing a robotics kit to students', 'object-top'),
      photo('07', 1600, 1200, 'Students holding their models at the Regional and State Level Science Exhibition 2026, with a trainer'),
    ],
  },
];

export type School = (typeof schools)[number];

/** One school's photographs as a gallery. Show recognisable children only with written parental consent. */
export default function SchoolProgram({ school }: { school: School }) {
  const { name: schoolName, place, photos } = school;
  const url = (file: string) => photoUrl(school.id, file);
  const [open, setOpen] = useState<number | null>(null);
  // Gallery rows hold two or three pictures; enough pairs are used that no row is left short.
  const paired = [0, 4, 2][photos.length % 3];
  const half = (i: number) => i < Math.min(2, paired) || i >= photos.length - Math.max(0, paired - 2);

  const picture = (i: number, sizes: string) => {
    const { file, width, height, alt, crop = '' } = photos[i];
    const smallWidth = width >= height ? 800 : 600;
    return (
      <button
        type="button"
        onClick={() => setOpen(i)}
        aria-label={`Open photo: ${alt}`}
        className="group block w-full overflow-hidden rounded-card border border-line bg-ink"
      >
        <img
          src={url(`${file}-sm`)}
          srcSet={`${url(`${file}-sm`)} ${smallWidth}w, ${url(file)} ${width}w`}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          className={`aspect-video w-full object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transform-none ${crop}`}
        />
      </button>
    );
  };

  return (
    <div>
      <div className="mb-8">
        <p className="eyebrow">
          <Mark />
          {PROGRAM}
        </p>
        <h2 className="h2">{schoolName}</h2>
        <p className="mt-2 flex items-center gap-2 text-slate">
          <i className="ri-map-pin-line" aria-hidden="true"></i>
          {place}
        </p>
      </div>

      <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-6">
        {photos.map(({ file }, i) => (
          <li key={file} className={`${i === 0 ? 'col-span-2' : ''} ${half(i) ? 'lg:col-span-3' : 'lg:col-span-2'}`}>
            {picture(i, half(i) ? '(min-width: 1024px) 600px, 100vw' : '(min-width: 1024px) 400px, 50vw')}
          </li>
        ))}
      </ul>

      <Lightbox
        slides={photos.map(({ file }) => ({ src: url(file), title: `${schoolName}, ${place}`, detail: PROGRAM }))}
        index={open}
        onChange={setOpen}
      />
    </div>
  );
}
