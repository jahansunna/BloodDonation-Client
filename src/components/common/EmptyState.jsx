function EmptyState({
  title = 'Nothing found',
  message = 'There is no data to show right now.',
  action,
}) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-red-50 text-xl">
        🩸
      </div>

      <h3 className="font-semibold text-slate-800">{title}</h3>

      <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
        {message}
      </p>

      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}

export default EmptyState