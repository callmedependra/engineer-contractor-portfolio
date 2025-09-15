export default function ProgressBar({ value }) {
  const v = Math.max(0, Math.min(100, Number(value) || 0))
  return (
    <div className="w-full bg-gray-200 rounded-full h-2" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={v}>
      <div className="h-2 rounded-full bg-brand-accent" style={{ width: `${v}%` }} />
    </div>
  )
}
