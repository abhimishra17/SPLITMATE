import { useEffect, useState } from 'react'
import Button from '../components/common/Button.jsx'
import Card from '../components/common/Card.jsx'
import { getHealthStatus } from '../services/healthService.js'

function DashboardPage() {
  const [health, setHealth] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false

    async function loadInitialHealth() {
      try {
        const data = await getHealthStatus()
        if (!ignore) {
          setHealth(data)
        }
      } catch {
        if (!ignore) {
          setError('Unable to reach backend API at http://localhost:8080/api/health')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    loadInitialHealth()
    return () => {
      ignore = true
    }
  }, [])

  const handleRecheck = async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getHealthStatus()
      setHealth(data)
    } catch {
      setError('Unable to reach backend API at http://localhost:8080/api/health')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1">
          Common layout and backend health check integration (US-04).
        </p>
      </div>

      <Card
        title="Backend Connection Status"
        subtitle="Live check via Axios → Spring Boot /api/health"
        action={
          <Button variant="secondary" onClick={handleRecheck} disabled={loading}>
            {loading ? 'Checking...' : 'Re-check'}
          </Button>
        }
      >
        {loading && <p className="text-sm text-slate-500">Connecting to backend...</p>}

        {!loading && error && (
          <div className="rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {!loading && health && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-800 space-y-1">
            <p className="font-semibold">Status: {health.status}</p>
            <p>Service: {health.service}</p>
            <p className="text-xs text-emerald-700">Timestamp: {health.timestamp}</p>
          </div>
        )}
      </Card>
    </div>
  )
}

export default DashboardPage
