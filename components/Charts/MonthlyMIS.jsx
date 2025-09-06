'use client'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js'
import { Line } from 'react-chartjs-2'
import { useMemo } from 'react'
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

export default function MonthlyMIS({ data, loading }) {
  const chartData = useMemo(() => {
    if (!data) return { labels: [], datasets: [] }
    return {
      labels: data.labels,
      datasets: data.lines.map((l, idx) => ({
        label: l.label,
        data: l.data,
        tension: 0.3,
        fill: false
      }))
    }
  }, [data])

  if (loading) return <div className="h-60 animate-pulse bg-gray-100 dark:bg-slate-800 rounded"></div>
  return <div className="h-60"><Line data={chartData} options={{ plugins: { legend: { position: 'top' } }}} /></div>
}
