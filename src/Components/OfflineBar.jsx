import { useState } from 'react'
import { useCars } from '../Context/CarsContext'

function OfflineBar() {
  const { offline, source, refresh, loading } = useCars()
  const [dismissed, setDismissed] = useState(false)

  if (!offline || dismissed) return null

  const cached = source === 'cache'

  return (
    <div className="offline-bar" role="status" aria-live="polite">
      <div className="container offline-bar-inner">
        <i className="bi bi-cloud-slash offline-bar-icon" aria-hidden="true"></i>
        <p>
          <strong>{cached ? 'Saved catalogue' : 'Offline catalogue'}</strong>
          {cached
            ? ' — showing the last cars loaded from the showroom. Live stock and prices return when the connection is back.'
            : ' — the live showroom is unreachable, so you are browsing the built-in collection.'}
        </p>
        <button
          type="button"
          className="offline-bar-retry"
          onClick={refresh}
          disabled={loading}
        >
          <i className={`bi ${loading ? 'bi-arrow-repeat' : 'bi-arrow-clockwise'}`}></i>
          {loading ? 'Checking…' : 'Retry'}
        </button>
        <button
          type="button"
          className="offline-bar-close"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss offline notice"
        >
          <i className="bi bi-x-lg"></i>
        </button>
      </div>
    </div>
  )
}

export default OfflineBar
