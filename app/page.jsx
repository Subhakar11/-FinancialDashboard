'use client'
import { useEffect, useState } from 'react'
import AUMCard from '../components/AUMCard'
import StatCard from '../components/StatCard'
import TimeFilter from '../components/TimeFilter'
import ClientsBubble from '../components/Charts/ClientsBubble'
import SIPBarLine from '../components/Charts/SIPBarLine'
import MonthlyMIS from '../components/Charts/MonthlyMIS'
import PdfButton from '../components/PdfButton'

export default function Page() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [range, setRange] = useState(7)

  const fetchData = async (r = 7) => {
    setLoading(true)
    const res = await fetch('/api/data')
    const json = await res.json()
    setData(json)
    setLoading(false)
  }

  useEffect(() => { fetchData(range) }, [])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Financial Dashboard</h1>
        <PdfButton targetId="dashboard-content" />
      </div>

      <div id="dashboard-content" className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <AUMCard data={data?.aum} loading={loading} />
          <AUMCard title="SIP" data={data?.sip} loading={loading} />
        </div>

        <TimeFilter selected={range} onChange={(v)=>{ setRange(v); fetchData(v) }} />

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <StatCard title="Purchases" value={data?.stats?.purchases} loading={loading} />
          <StatCard title="Redemptions" value={data?.stats?.redemptions} loading={loading} />
          <StatCard title="Rejected Tx" value={data?.stats?.rejected} loading={loading} />
          <StatCard title="SIP Rejections" value={data?.stats?.sip_rejections} loading={loading} />
          <StatCard title="New SIP" value={data?.stats?.new_sip} loading={loading} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="col-span-1 lg:col-span-1 bg-[--card] rounded-2xl p-4 shadow">
            <h2 className="font-medium mb-2">Clients</h2>
            <ClientsBubble data={data?.clientsBubble} loading={loading} />
          </div>

          <div className="col-span-1 lg:col-span-2 bg-[--card] rounded-2xl p-4 shadow">
            <h2 className="font-medium mb-2">SIP Business</h2>
            <SIPBarLine data={data?.sipBusiness} loading={loading} />
          </div>

          <div className="col-span-1 lg:col-span-3 bg-[--card] rounded-2xl p-4 shadow">
            <h2 className="font-medium mb-2">Monthly MIS</h2>
            <MonthlyMIS data={data?.monthlyMIS} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  )
}
