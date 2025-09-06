export default function StatCard({ title, value, loading }) {
  return (
    <div className="bg-[--card] rounded-xl p-4 shadow flex-col">
      <div className="text-sm text-slate-500">{title}</div>
      {loading ? <div className="h-8 w-24 bg-gray-200 dark:bg-slate-700 rounded my-2 animate-pulse"/> : <div className="text-xl font-semibold">{value}</div>}
    </div>
  )
}
