'use client'

import Navbar from '@/components/navbar'

export default function ReportsPage() {
  return (
    <main className="flex min-h-screen flex-col items-center p-20">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Reports</h1>
        <p className="text-gray-600 mb-4">
          Welcome to the Reports dashboard. Here you can view analytics and insights from your invoice classification data.
        </p>
        {/* Add your reports content here */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md border">
            <h3 className="text-lg font-semibold mb-2">Classification Accuracy</h3>
            <p className="text-gray-600">View accuracy metrics for invoice classification</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border">
            <h3 className="text-lg font-semibold mb-2">Processing Volume</h3>
            <p className="text-gray-600">Track the number of invoices processed</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border">
            <h3 className="text-lg font-semibold mb-2">Error Analysis</h3>
            <p className="text-gray-600">Analyze classification errors and patterns</p>
          </div>
        </div>
      </div>
    </main>
  )
}