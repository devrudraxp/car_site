import { useEffect, useState } from 'react'

function LoadingScreen({ isLoading, onComplete }) {
  const [hidden, setHidden] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!isLoading) return
    const timeout = setTimeout(() => {
      setHidden(true)
      const t2 = setTimeout(() => {
        setDone(true)
        onComplete()
      }, 600)
      return () => clearTimeout(t2)
    }, 1500)
    return () => {
      clearTimeout(timeout)
    }
  }, [isLoading, onComplete])

  if (done || !isLoading) {
    return null
  }

  return (
    <div className={`loading-screen${hidden ? ' hidden' : ''}`}>
      <div className="loading-content">
        <div className="logo-mark">CAR</div>
        <div className="brand-name">CAR CONCEPT</div>
        <div className="loading-spinner animate-pulse">
          <div className="spinner-circle"></div>
        </div>
        <p className="loading-text">Loading Premium Indian Automobiles</p>
      </div>
    </div>
  )
}

export default LoadingScreen