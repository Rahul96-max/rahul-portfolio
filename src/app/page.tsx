import PageSection from "@/components/PageSection";

export default function HomePage() {
  return (
    <PageSection
      title="Rahul Santosh Jagtap"
      subtitle="AI & Machine Learning Engineer"
    >
      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CONTENT */}
        <div>
          <p className="text-gray-400 leading-relaxed mb-6">
            B.Tech Computer Science (AI) student passionate about Machine
            Learning, Deep Learning, and building real-world AI systems.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="/resume/Rahuls resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg border border-sky-400 text-sky-400 hover:bg-sky-400 hover:text-black transition"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* RIGHT CONTENT – PROFILE IMAGE */}
        <div className="flex justify-center">
          <img
            src="/profile.jpg"
            alt="Rahul Santosh Jagtap"
            className="w-72 h-72 rounded-full object-cover border-4 border-sky-400 shadow-xl"
          />
        </div>

      </div>
    </PageSection>
  );
}
