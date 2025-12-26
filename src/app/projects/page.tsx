import PageSection from "@/components/PageSection";
import GlassCard from "@/components/GlassCard";

export default function ProjectsPage() {
  return (
    <PageSection
      title="Featured Projects"
      subtitle="A selection of projects showcasing my skills and experience"
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {/* Project 1 */}
        <GlassCard title="Plant Disease Detection System">
          <p className="text-gray-400 mb-4 leading-relaxed">
            An AI-based system that uses Convolutional Neural Networks (CNN) to
            detect plant diseases from leaf images. The project helps in early
            disease identification to reduce crop loss.
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-6">
            <TechTag name="Python" />
            <TechTag name="TensorFlow" />
            <TechTag name="CNN" />
            <TechTag name="OpenCV" />
            <TechTag name="Streamlit" />
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <a
              href="https://github.com/Rahul96-max/Plant-disease-detection-system"
              target="_blank"
              className="px-4 py-2 rounded-lg bg-sky-400 text-black font-medium"
            >
              View Code
            </a>
          </div>
        </GlassCard>

        {/* Project 2 (Placeholder – Future Expansion) */}
        <GlassCard title="AI Portfolio Website" accent="violet">
          <p className="text-gray-400 mb-4 leading-relaxed">
            A modern, responsive personal portfolio built using Next.js and
            Tailwind CSS. Designed with a dark theme and glassmorphism to
            showcase skills, projects, and experience professionally.
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            <TechTag name="Next.js" />
            <TechTag name="React" />
            <TechTag name="Tailwind CSS" />
            <TechTag name="TypeScript" />
          </div>

          <div className="flex gap-3">
            <span className="px-4 py-2 rounded-lg bg-slate-800 text-gray-400 text-sm">
              Live Soon
            </span>
          </div>
        </GlassCard>

        {/* Project 3 (Placeholder – Future Expansion) */}
        <GlassCard title="Machine Learning Experiments">
          <p className="text-gray-400 mb-4 leading-relaxed">
            A collection of machine learning experiments and mini-projects
            focusing on data analysis, model training, and performance
            evaluation using Python libraries.
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            <TechTag name="Python" />
            <TechTag name="Scikit-learn" />
            <TechTag name="Pandas" />
            <TechTag name="NumPy" />
          </div>

          <div className="flex gap-3">
            <span className="px-4 py-2 rounded-lg bg-slate-800 text-gray-400 text-sm">
              In Progress
            </span>
          </div>
        </GlassCard>

      </div>
    </PageSection>
  );
}

/* ================== COMPONENTS ================== */

function TechTag({ name }: { name: string }) {
  return (
    <span className="px-3 py-1 text-xs rounded-full bg-slate-800 text-sky-300">
      {name}
    </span>
  );
}
