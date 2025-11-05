'use client'
import { useState } from 'react'
import { authService } from '@/services/authService'

export function  useAuth() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const sendOtp = async (mobileNumber) => {
    setLoading(true)
    setError(null)
    try {
      const response = await authService.sendOtp(mobileNumber)
      return response
    } catch (err) {
      setError(err.message)
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }

  const verifyOtp = async (mobileNumber, otp) => {
    setLoading(true)
    setError(null)
    try {
      const response = await authService.verifyOtp(mobileNumber, otp)
      return response
    } catch (err) {
      setError(err.message)
      return { success: false, error: err.message }
    } finally {
      setLoading(false)
    }
  }

  return { loading, error, sendOtp, verifyOtp }
}