const styles = {
  pending: 'bg-amber-100 text-amber-800',
  'in-progress': 'bg-blue-100 text-blue-800',
  done: 'bg-emerald-100 text-emerald-800',
  canceled: 'bg-slate-200 text-slate-700',
  active: 'bg-emerald-100 text-emerald-800',
  blocked: 'bg-red-100 text-red-800',
}

function StatusBadge({ status }) {
  const label = status?.replace('-', ' ') || 'unknown'

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
        styles[status] || 'bg-slate-100 text-slate-700'
      }`}
    >
      {label}
    </span>
  )
}

export default StatusBadge