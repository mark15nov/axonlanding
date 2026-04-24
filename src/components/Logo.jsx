export function AxonLogo({ className = '', size = 30 }) {
  // Full wordmark (icon + axon text)
  return (
    <img
      src="/axon-logo.png"
      alt="axon"
      className={`shrink-0 ${className}`}
      style={{ height: size, width: 'auto' }}
    />
  )
}

export function AxonMark({ size = 48, className = '' }) {
  // Icon only
  return (
    <img
      src="/axon-icon.png"
      alt="axon"
      className={`shrink-0 ${className}`}
      style={{ height: size, width: 'auto' }}
    />
  )
}
