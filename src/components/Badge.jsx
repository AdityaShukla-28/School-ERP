import './Badge.css'

function Badge({ type = 'info', children }) {
  return (
    <span className={`badge-pill ${type}`}>
      {children}
    </span>
  )
}

export default Badge
