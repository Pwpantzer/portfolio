export default function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="py-10">
      {/* Header */}
      <h2 className="text-3xl font-bold tracking-tight text-gray-900">
        {title}
      </h2>

      {subtitle && (
        <p className="text-gray-600 mt-1">
          {subtitle}
        </p>
      )}

      {/* Divider */}
      <hr className="mt-6 mb-10 border-gray-300" />

      {/* Body */}
      <div>{children}</div>
    </section>
  );
}
