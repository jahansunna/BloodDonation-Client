function Loading({ text = 'Loading...' }) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-slate-500">
      <span className="h-9 w-9 animate-spin rounded-full border-4 border-red-100 border-t-red-600" />

      <p className="text-sm">{text}</p>
    </div>
  )
}

export default Loading