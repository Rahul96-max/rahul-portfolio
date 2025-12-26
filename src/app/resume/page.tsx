export default function Resume() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-3xl font-bold mb-6">Resume</h1>

      <iframe
        src="/resume/Rahul_Jagtap_Resume.pdf"
        className="w-full h-[800px] border border-slate-800 rounded-lg"
      />

      <a
        href="/resume/Rahul_Jagtap_Resume.pdf"
        download
        className="inline-block mt-6 bg-sky-500 px-6 py-2 rounded-lg"
      >
        Download Resume
      </a>
    </div>
  );
}
