export default function OrnamentDivider({ align = 'center', className = '' }) {
  const isStart = align === 'start'
  return (
    <div
      className={`pc-divider ${isStart ? 'pc-divider--start' : ''} ${className}`}
      aria-hidden="true"
    >
      <span className="pc-divider__line" />
      <span className="pc-divider__gem" />
      <span className="pc-divider__line" />
    </div>
  )
}
