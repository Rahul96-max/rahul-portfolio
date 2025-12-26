export default function PageSection({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="min-h-screen px-6 py-20 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold">
          {title.split(" ")[0]}{" "}
          <span className="text-sky-400">
            {title.split(" ").slice(1).join(" ")}
          </span>
        </h1>
        {subtitle && (
          <p className="text-gray-400 mt-3 max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>

      {children}
    </section>
  );
}
