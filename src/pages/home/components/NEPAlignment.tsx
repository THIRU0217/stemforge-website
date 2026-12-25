import Mark from '@/components/feature/Mark';
import NEPPath from './NEPPath';

const alignments = [
  {
    icon: 'ri-hand-heart-line',
    title: 'Competency-Based Learning',
    description: 'Hands-on projects and problem-solving activities that develop critical thinking, creativity, and practical skills aligned with NEP 2020 competency framework.',
    boards: ['CBSE', 'ICSE', 'State Boards']
  },
  {
    icon: 'ri-links-line',
    title: 'Multidisciplinary Approach',
    description: 'Seamless integration with Mathematics, Science, and Computer Science curricula, breaking traditional subject silos for holistic learning.',
    boards: ['CBSE', 'ICSE', 'State Boards']
  },
  {
    icon: 'ri-tools-line',
    title: 'Skill Development Focus',
    description: 'Emphasis on coding, robotics, AI literacy, design thinking, and 21st-century skills that prepare students for future careers.',
    boards: ['CBSE', 'ICSE', 'State Boards']
  }
];

const subjects = [
  { subject: 'Mathematics', topics: ['Geometry', 'Algebra', 'Statistics'], icon: 'ri-calculator-line' },
  { subject: 'Science', topics: ['Physics', 'Chemistry', 'Biology'], icon: 'ri-flask-line' },
  { subject: 'Computer Science', topics: ['Programming', 'Algorithms', 'Data Structures'], icon: 'ri-code-s-slash-line' },
  { subject: 'Design & Arts', topics: ['CAD', '3D Modeling', 'Creative Design'], icon: 'ri-palette-line' }

];

export default function NEPAlignment() {
  return (
    <section className="section bg-paper">
      <div className="wrap">
        <div className="on-dark mb-12 rounded-card bg-ink px-6 py-14 text-center text-white md:px-12 lg:py-20">
          <i className="ri-double-quotes-l text-4xl text-spark" aria-hidden="true"></i>
          <h2 className="mx-auto my-4 max-w-[30ch] text-2xl font-normal leading-snug md:text-4xl md:leading-tight">
            Aligned with National Education Policy 2020 – Experiential Learning, Skill Development, and 21st Century Competencies
          </h2>
          <i className="ri-double-quotes-r text-4xl text-spark" aria-hidden="true"></i>
        </div>

        <div className="mb-16 lg:mb-24">
          <NEPPath
            items={alignments}
            card={(item, reached) => (
              <article className={`card card-lift flex w-full flex-col p-8 ${reached ? '!border-spark' : ''}`}>
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-spark">
                  <i className={`${item.icon} text-2xl`} aria-hidden="true"></i>
                </span>
                <h3 className="mb-3 text-xl font-normal">{item.title}</h3>
                <p className="mb-6 text-sm text-slate">{item.description}</p>
                <ul className="mt-auto flex flex-wrap gap-2">
                  {item.boards.map((board) => (
                    <li key={board} className="inline-flex items-center gap-2 rounded-full bg-spark-soft px-3 py-1 text-sm font-medium">
                      <Mark className="h-3 w-3" />
                      {board}
                    </li>
                  ))}
                </ul>
              </article>
            )}
          />
        </div>

        <h3 className="h2 mb-4">Curriculum Mapping &amp; Integration</h3>
        <p className="lead mb-10">
          Our modules seamlessly integrate with your existing curriculum, enhancing learning outcomes across subjects
        </p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {subjects.map((subject) => (
            <div key={subject.subject} className="card card-lift p-7">
              <i className={`${subject.icon} mb-4 block text-3xl`} aria-hidden="true"></i>
              <h4 className="mb-3 font-display text-lg font-medium">{subject.subject}</h4>
              <ul className="space-y-2">
                {subject.topics.map((topic) => (
                  <li key={topic} className="flex items-center gap-2 text-sm text-slate">
                    <i className="ri-arrow-right-s-line text-amber-text" aria-hidden="true"></i>
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
