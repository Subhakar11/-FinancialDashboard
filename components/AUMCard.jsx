import React from 'react'

export default function AUMCard({ title = 'AUM', data, loading }) {
  return (
    <div className="bg-[--card] rounded-2xl p-6 shadow flex flex-col justify-between">
      <div>
        <div className="text-sm text-slate-400">{title}</div>
        {loading ? <div className="h-8 w-40 bg-gray-200 dark:bg-slate-700 rounded my-2 animate-pulse"/> : <div className="text-2xl font-bold">{data?.value}</div>}
        {loading ? <div className="h-4 w-20 bg-gray-200 dark:bg-slate-700 rounded my-2 animate-pulse"/> : <div className={`text-sm ${data?.mom >= 0 ? 'text-green-500' : 'text-red-400'}`}>{data?.mom}% MoM</div>}
      </div>
      <div className="mt-4">
        <button className="px-4 py-2 bg-indigo-600 text-white rounded">View Report</button>
      </div>
    </div>
  )
}
