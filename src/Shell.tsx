import { AppRoutes } from './router';
import Navbar from './components/feature/Navbar';
import ScrollToTop from './components/feature/ScrollToTop';
import Reveal from './components/feature/Reveal';
import SeoHead from './seo/SeoHead';

/** Everything inside the router, shared by the browser and the build that writes the HTML files. */
export default function Shell() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <AppRoutes />
      <Reveal />
      <SeoHead />
    </>
  );
}
