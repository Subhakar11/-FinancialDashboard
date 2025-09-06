'use client'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Tooltip, Legend } from 'chart.js'
import { Chart } from 'react-chartjs-2'
import { useMemo } from 'react'
ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Tooltip, Legend)

export default function SIPBarLine({ data, loading }) {
  const chartData = useMemo(() => {
    if (!data) return { labels: [], datasets: [] }
    return {
      labels: data.labels,
      datasets: [
        { type: 'bar', label: 'SIP Volume', data: data.bar, yAxisID: 'y' },
        { type: 'line', label: 'SIP Trend', data: data.line, yAxisID: 'y' }
      ]
    }
  }, [data])

  if (loading) return <div className="h-60 animate-pulse bg-gray-100 dark:bg-slate-800 rounded"></div>
  return <div className="h-60"><Chart type='bar' data={chartData} /></div>
}
