'use client'

export default function Home() {
  // Automatically redirect all users to /reports
  if (typeof window !== 'undefined') {
    window.location.href = '/reports'
  }

  // Return null since we're redirecting
  return null
}
