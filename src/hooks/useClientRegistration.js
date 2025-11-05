'use client'
import { useState } from 'react'
import { clientService } from '@/services/clientService'

export function useClientRegistration() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const addClientDetails = async (clientData) => {
    setLoading(true)
    setError(null)
    try {
      const response = await clientService.addClientDetails(clientData)
      return response
    } catch (err) {
      setError(err.message)
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }

  const updateClientDetails = async (clientData) => {
    setLoading(true)
    setError(null)
    try {
      const response = await clientService.updateClientDetails(clientData)
      return response
    } catch (err) {
      setError(err.message)
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }

  return {
    loading,
    error,
    addClientDetails,
    updateClientDetails
  }
}
