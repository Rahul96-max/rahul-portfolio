import PageSection from "@/components/PageSection";
import GlassCard from "@/components/GlassCard";

export default function AboutPage() {
  return (
    <PageSection
      title="About Me"
      subtitle="A brief introduction to my academic journey and interests"
    >
      {/* Top Info Cards */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">

        <GlassCard title="Education">
          <p className="font-medium">B.Tech Computer Science (AI)</p>
          <p className="text-gray-400 mt-1">Parul University</p>
          <p className="text-gray-500 text-sm mt-2">
            7th Semester · Artificial Intelligence Specialization
          </p>
        </GlassCard>

        <GlassCard title="Technical Focus" accent="violet">
          <p>Artificial Intelligence</p>
          <p className="text-gray-400 mt-1">Machine Learning</p>
          <p className="text-gray-400 mt-1">Deep Learning</p>
          <p className="text-gray-400 mt-1">Web Development</p>
        </GlassCard>

        <GlassCard title="Career Goal">
          <p className="text-gray-400 leading-relaxed">
            To start my career as an AI / Machine Learning Engineer and work on
            real-world problems using data-driven and scalable solutions.
          </p>
        </GlassCard>

      </div>

      {/* Journey Section */}
      <GlassCard title="My Journey">
        <p className="text-gray-400 leading-relaxed mb-4">
          I am a Computer Science Engineering student specializing in Artificial
          Intelligence. During my academic journey, I have developed a strong
          interest in Machine Learning and Deep Learning, particularly in
          building intelligent systems that solve practical problems.
        </p>

        <p className="text-gray-400 leading-relaxed mb-4">
          I have hands-on experience with Python, Machine Learning algorithms,
          Convolutional Neural Networks (CNN), and data processing tools. I enjoy
          experimenting with models, analyzing data, and continuously improving
          my technical skills.
        </p>

        <p className="text-gray-400 leading-relaxed">
          Alongside AI, I have also explored modern web technologies like React
          and Next.js to build clean, user-friendly interfaces for my projects.
          I am currently seeking internship opportunities where I can apply my
          knowledge, learn from industry professionals, and grow as an engineer.
        </p>
      </GlassCard>
    </PageSection>
  );
}
