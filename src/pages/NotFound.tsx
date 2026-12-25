import { Link } from 'react-router-dom';
import { markShapes } from './home/components/markShapes';

export default function NotFound() {
  return (
    <main className="on-dark flex min-h-screen flex-col items-center justify-center bg-ink px-6 py-32 text-center text-white">
      <svg viewBox="550 253 900 1014" className="mb-10 w-28 fill-spark" aria-hidden="true">
        {markShapes.map((shape, i) => (
          <path key={shape.letter} d={shape.d} className="assemble" style={{ animationDelay: `${i * 140}ms` }} />
        ))}
      </svg>
      <p className="font-display text-7xl font-normal text-spark">404</p>
      <h1 className="h2 mb-8 mt-2">Page not found</h1>
      <Link to="/" className="btn btn-spark">
        Home
      </Link>
    </main>
  );
}
