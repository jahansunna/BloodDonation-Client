function Input({ label, error, className = '', id, ...props }) {
  return (
    <label className="block">
      {label && (
        <span className="mb-1.5 block text-sm font-medium text-slate-700">
          {label}
        </span>
      )}

      <input
        id={id}
        className={`w-full rounded-lg border bg-white px-3 py-2.5 text-slate-800 outline-none transition placeholder:text-slate-400 focus:ring-4 ${
          error
            ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
            : 'border-slate-300 focus:border-red-500 focus:ring-red-100'
        } ${className}`}
        {...props}
      />

      {error && (
        <span className="mt-1 block text-xs text-red-600">{error}</span>
      )}
    </label>
  )
}

export default Input