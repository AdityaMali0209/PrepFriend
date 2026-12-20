import { useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { checkBackendHealth } from '../services/healthService.js'
function BackendStatus() {
  const [status, setStatus] = useState('checking')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true

    checkBackendHealth()
      .then((data) => {
        if (active) {
          setStatus(
            data.status === 'UP'
              ? 'connected'
              : 'disconnected'
          )
        }
      })
      .catch(() => {
        if (active) {
          setStatus('disconnected')
        }
      })

    return () => {
      active = false
    }
  }, [attempt])

  const statusConfig = {
    checking: {
      label: 'Connecting...',
      color: 'bg-yellow-500',
    },
    connected: {
      label: 'Backend Connected',
      color: 'bg-green-500',
    },
    disconnected: {
      label: 'Backend Disconnected',
      color: 'bg-red-500',
    },
  }

  const retry = () => {
    setStatus('checking')
    setAttempt((previous) => previous + 1)
  }

  return (
    <div className="flex items-center gap-2 text-sm">
      <span
        className={`h-2.5 w-2.5 rounded-full ${statusConfig[status].color}`}
      />

      <span aria-live="polite">
        {statusConfig[status].label}
      </span>

      <button
        onClick={retry}
        disabled={status === 'checking'}
        aria-label="Retry backend connection"
        className="p-1 hover:bg-gray-100 rounded"
      >
        <RefreshCw size={14} />
      </button>
    </div>
  )
}

export default BackendStatus