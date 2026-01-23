'use client'

import { useEffect, useState } from 'react'

interface ApiResponse {
  message: string
  status: string
}

export default function Home() {
  const [backendData, setBackendData] = useState<ApiResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    // Backend URL - use relative path for Ingress routing
    const backendUrl = '/api'
    
    // Fetch data from backend
    fetch(`${backendUrl}/hello`)
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`)
        }
        return res.json()
      })
      .then(data => {
        setBackendData(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Backend connection error:', err)
        setError('Failed to connect to backend!')
        setLoading(false)
      })
  }, [])

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full">
        <h1 className="text-4xl font-bold text-center mb-6 text-gray-800">
          🚀 Bootleka DevOps
        </h1>
        
        <div className="bg-gray-100 p-6 rounded-xl">
          {loading && (
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-2"></div>
              <p className="text-gray-600">Loading...</p>
            </div>
          )}
          
          {error && (
            <div className="text-center">
              <p className="text-red-600 font-semibold mb-2">❌ {error}</p>
              <p className="text-sm text-gray-500">Is the backend running?</p>
            </div>
          )}
          
          {backendData && (
            <div className="text-center">
              <p className="text-2xl mb-4">✅ Connection Successful!</p>
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <p className="text-green-800 font-semibold mb-2">
                  Backend Response:
                </p>
                <p className="text-gray-700 text-lg">{backendData.message}</p>
                <p className="text-sm text-gray-500 mt-2">
                  Status: {backendData.status}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Frontend: Next.js 16</p>
          <p>Backend: Spring Boot 3</p>
          <p>Domain: bootleka.store</p>
        </div>
      </div>
    </main>
  )
}
