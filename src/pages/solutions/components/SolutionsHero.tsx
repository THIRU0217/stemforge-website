import RevealWords from '@/components/feature/RevealWords';
import PageHero from '@/components/feature/PageHero';
import background from '@/assets/ai/hero-solutions.webp';

export default function SolutionsHero() {
  return (
    <PageHero image={background} abstract>
      <h1 className="h1 mb-6 max-w-[26ch]">
        <RevealWords>
          Comprehensive STEAM Solutions<br />
          <span className="text-spark">For Every School</span>
        </RevealWords>
      </h1>
      <p className="max-w-[60ch] text-base text-mist md:text-lg">
        From complete lab infrastructure to teacher training and student career guidance—everything you need for successful STEAM integration
      </p>
    </PageHero>
  );
}
