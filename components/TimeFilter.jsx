export default function TimeFilter({ selected, onChange }) {
  const buttons = [3,7,10,30]
  return (
    <div className="flex gap-3">
      {buttons.map(b => (
        <button
          key={b}
          onClick={() => onChange(b)}
          className={`px-3 py-2 rounded ${selected === b ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-slate-800 border'}`}
        >
          {b} Days
        </button>
      ))}
    </div>
  )
}
