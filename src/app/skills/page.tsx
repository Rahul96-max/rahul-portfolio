export default function SkillsPage() {
  return (
    <section className="min-h-screen px-6 py-16 max-w-7xl mx-auto">

      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold">
          Technical <span className="text-sky-400">Skills</span>
        </h1>
        <p className="text-gray-400 mt-3">
          Constantly learning and improving my tech stack
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid lg:grid-cols-3 gap-8">

        {/* Frontend */}
        <SkillCard title="Frontend Development">
          <SkillBar name="React.js" level={90} />
          <SkillBar name="JavaScript" level={85} />
          <SkillBar name="HTML / CSS" level={90} />
          <SkillBar name="Tailwind CSS" level={88} />
          <SkillBar name="Responsive Design" level={80} />
        </SkillCard>

        {/* Backend */}
        <SkillCard title="Backend Development" accent="violet">
          <SkillBar name="Node.js" level={80} />
          <SkillBar name="Express.js" level={82} />
          <SkillBar name="REST APIs" level={85} />
          <SkillBar name="Authentication" level={75} />
        </SkillCard>

        {/* Tools */}
        <SkillCard title="Database & Tools">
          <SkillBar name="MongoDB" level={82} />
          <SkillBar name="Git & GitHub" level={88} />
          <SkillBar name="Postman" level={80} />
          <SkillBar name="VS Code" level={90} />
        </SkillCard>

        {/* Languages */}
        <SkillCard title="Programming Languages" accent="violet">
          <SkillBar name="Python" level={90} />
          <SkillBar name="Java" level={75} />
          <SkillBar name="JavaScript" level={85} />
        </SkillCard>

        {/* Core CS */}
        <SkillCard title="Core Concepts">
          <SkillBar name="Data Structures" level={82} />
          <SkillBar name="Algorithms" level={80} />
          <SkillBar name="OOP Concepts" level={85} />
          <SkillBar name="Problem Solving" level={88} />
        </SkillCard>

        {/* Additional */}
        <SkillCard title="Additional Skills" accent="violet">
          <SkillBar name="Debugging" level={80} />
          <SkillBar name="Code Review" level={78} />
          <SkillBar name="Team Collaboration" level={82} />
        </SkillCard>

      </div>
    </section>
  );
}

/* ================= COMPONENTS ================= */

function SkillCard({
  title,
  accent = "sky",
  children,
}: {
  title: string;
  accent?: "sky" | "violet";
  children: React.ReactNode;
}) {
  return (
    <div className="glass rounded-2xl p-6">
      <h2
        className={`text-lg font-semibold mb-6 ${
          accent === "violet" ? "text-violet-400" : "text-sky-400"
        }`}
      >
        {title}
      </h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function SkillBar({ name, level }: { name: string; level: number }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span>{name}</span>
        <span className="text-gray-400">{level}%</span>
      </div>
      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-sky-400 to-violet-500"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}
