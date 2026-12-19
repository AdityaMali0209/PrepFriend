export default function FeatureCard({
  icon: Icon,
  title,
  description
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">

      <div className="mb-5 inline-flex rounded-xl bg-indigo-100 p-4">
        <Icon size={30} className="text-indigo-600" />
      </div>

      <h3 className="text-xl font-bold text-slate-900">
        {title}
      </h3>

      <p className="mt-3 leading-relaxed text-slate-600">
        {description}
      </p>

    </div>
  )
}