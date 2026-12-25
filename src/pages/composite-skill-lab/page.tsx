import Footer from '@/components/feature/Footer';
import BackToTop from '@/components/feature/BackToTop';
import PageHero from '@/components/feature/PageHero';
import Ticks from '@/components/feature/Ticks';
import heroImage from '@/assets/ai/hero-integration.webp';

/**
 * Information only, taken from the CBSE documents linked at the foot of the page.
 * The "#setup" section (our own offer) is on hold until the company confirms it supplies these labs.
 */
const sources = [
  {
    title: 'CBSE Circular Skill-13/2026, 20 March 2026: Guidelines for Establishment of Composite Skill Labs',
    url: 'https://cbseacademic.nic.in/web_material/Circulars/2026/13_Circular_2026.pdf',
  },
  {
    title: 'CBSE Circular Skill-75/2024, 23 August 2024: Setting up of Composite Skill Labs',
    url: 'https://cbseacademic.nic.in/web_material/Circulars/2024/75_Circular_2024.pdf',
  },
  {
    title: 'CBSE booklet: Guidelines for setting up Composite Skill Lab in Schools',
    url: 'https://skilleducation.cbseit.in/web_material/handbooks_manuals/2026-2027/comp_skill_lab.pdf',
  },
];

const sectors = [
  { form: 'Work with life forms', list: ['Agriculture and Gardening', 'Food Production'] },
  { form: 'Work with machines and materials', list: ['Electronics / Mechatronics', 'Apparel', 'Automotive', 'Shaping Materials', 'IT/ITeS'] },
  { form: 'Human services', list: ['Healthcare', 'Beauty & Wellness', 'Retail'] },
];

export default function CompositeSkillLab() {
  return (
    <div className="min-h-screen bg-paper">
      <PageHero image={heroImage} abstract>
        <h1 className="h1 mb-6 max-w-[22ch]">CBSE Composite Skill Lab Guide for Schools</h1>
        <p className="max-w-[60ch] text-base text-mist md:text-lg">
          What CBSE asks schools to set up, how much space it needs, the deadline, the equipment and the likely cost, in plain language
          for principals and school managements.
        </p>
      </PageHero>

      <section id="guidelines" className="section relative z-10 -mt-11 rounded-t-panel bg-paper">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <h2 className="h2 lg:col-span-4">CBSE Composite Skill Lab guidelines</h2>
          <div className="space-y-6 lg:col-span-8">
            <p className="lead">
              CBSE requires its affiliated schools to set up a Composite Skill Lab: one shared, hands-on space for several skill
              subjects. The requirement comes from Circular Skill-75/2024, and Circular Skill-13/2026 issued the detailed guidelines.
            </p>
            <dl className="card divide-y divide-line">
              {[
                ['Space', 'One lab of 600 sq. ft. for Classes VI–XII, or two labs of 400 sq. ft. each: one for Classes VI–X and one for Classes XI–XII.'],
                ['Deadline for affiliated schools', 'By 22 August 2027.'],
                ['Schools seeking fresh affiliation', 'The lab, with the necessary equipment and machinery, is mandatory.'],
                ['Subjects', 'The booklet recommends at least three skill subjects, covering all three forms of work.'],
                ['Room', 'Room for a batch of 25–40 students, with ventilation, safe electrical wiring and two clear walls for tool boards and posters.'],
                ['Safety', 'The booklet lists two wide exit doors, fire extinguishers near the lab, first aid and supervision during practical work.'],
                ['Existing labs', 'An Atal Tinkering Lab or IT lab can help deliver some subjects, but cannot be converted into the Composite Skill Lab.'],
              ].map(([term, text]) => (
                <div key={term} className="grid gap-1 p-6 md:grid-cols-[14rem_1fr] md:gap-6">
                  <dt className="font-medium">{term}</dt>
                  <dd className="text-slate">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="equipment" className="section border-y border-line bg-white">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <h2 className="h2 lg:col-span-4">Composite skill lab equipment list</h2>
          <div className="space-y-8 lg:col-span-8">
            <p className="lead">
              CBSE calls its tool list suggestive: schools may adopt what fits their readiness and the subjects they choose. The booklet
              groups tools by sector, with quantities for a class of 40 students.
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              {sectors.map((group) => (
                <div key={group.form} className="rounded-card bg-paper p-6">
                  <h3 className="mb-3 text-base font-medium">{group.form}</h3>
                  <ul className="space-y-2 text-sm text-slate">
                    {group.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div>
              <h3 className="mb-3 text-xl font-normal">Examples from the electronics list</h3>
              <Ticks items={['4 Arduino UNO boards with cables', '4 breadboards and 4 DC motors', '4 ESP32 boards and 4 DHT11 sensors', '4 digital multimeters', '2 sets of hand tools']} />
            </div>
            <div>
              <h3 className="mb-3 text-xl font-normal">For AI work and safety</h3>
              <Ticks
                items={[
                  'Three to five desktop or laptop computers (the booklet gives minimum specifications)',
                  'One CO2 or ABC fire extinguisher, one first aid box and two sand buckets',
                  '15 pairs of work gloves, 15 aprons and 8 rubber mats',
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section id="cost" className="section bg-paper">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <h2 className="h2 lg:col-span-4">Composite skill lab cost</h2>
          <div className="space-y-6 lg:col-span-8">
            <div className="card p-8">
              <p className="text-sm text-slate">CBSE's own indication</p>
              <p className="my-1 font-display text-4xl font-normal">About ₹3–6 lakhs</p>
              <p className="text-sm text-slate">Depending on the skill subjects chosen, the size of the lab and the type of furniture.</p>
            </div>
            <p className="lead">
              CBSE says this costing is only suggestive. Schools with more students may need more tools, and branded or specialised
              equipment costs more. It is not a quotation from STEMForge Tech Labs.
            </p>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-white" aria-labelledby="guide-sources">
        <div className="wrap">
          <h2 id="guide-sources" className="mb-4 text-xl font-medium">
            Sources
          </h2>
          <ul className="space-y-2 text-sm">
            {sources.map((source) => (
              <li key={source.url}>
                <a href={source.url} target="_blank" rel="noopener" className="break-words text-amber-text underline">
                  {source.title}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-slate">Checked on 25 December 2026. Confirm the current requirement with CBSE before you buy.</p>
        </div>
      </section>
      <Footer />
      <BackToTop />
    </div>
  );
}
