/** How the 12-month model relates to NEP 2020 and CBSE's Computational Thinking and AI curriculum. */
export default function NepCbse() {
  const link = 'text-amber-text underline';
  return (
    <section id="nep-cbse" className="section border-y border-line bg-white">
      <div className="wrap grid gap-10 lg:grid-cols-12">
        <h2 className="h2 lg:col-span-5">NEP 2020 STEAM education and CBSE AI learning</h2>
        <div className="space-y-5 lg:col-span-7">
          <p className="lead">
            <a href="https://ncert.nic.in/cncl/resources/pdf/NEP_Final_English_0.pdf" target="_blank" rel="noopener" className={link}>
              NEP 2020
            </a>{' '}
            asks for experiential, competency-based learning. Our 12-month model maps STEAM activities to chapters and learning outcomes
            in Mathematics, Science and Computer Science.
          </p>
          <p className="lead">
            CBSE has published its own{' '}
            <a href="https://cbseacademic.nic.in/web_material/CurriculumMain27/CTAI_Pri_2026-27.pdf" target="_blank" rel="noopener" className={link}>
              Computational Thinking and AI curriculum for Classes 3 to 8
            </a>
            , with 50 hours a year for Classes 3–5 and 100 hours a year for Classes 6–8. Our AI and robotics lab includes block-based
            programming, Python and machine learning tools that schools can use for hands-on work. Ask us which parts fit your classes.
          </p>
        </div>
      </div>
    </section>
  );
}
