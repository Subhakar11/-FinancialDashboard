'use client'
import { Bubble } from 'react-chartjs-2'
import { Chart as ChartJS, LinearScale, PointElement, Tooltip, Legend } from 'chart.js'
import { useMemo } from 'react'
ChartJS.register(LinearScale, PointElement, Tooltip, Legend)

export default function ClientsBubble({ data, loading }) {
  const chartData = useMemo(() => ({
    datasets: [{
      label: 'Clients',
      data: data || [],
      backgroundColor: 'rgba(59,130,246,0.5)'
    }]
  }), [data])

  if (loading) return <div className="h-56 animate-pulse bg-gray-100 dark:bg-slate-800 rounded"></div>
  return <div className="h-56"><Bubble data={chartData} options={{plugins:{legend:{display:false}}}} /></div>
}
