export default function GlassCard({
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
      {children}
    </div>
  );
}
