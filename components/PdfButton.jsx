'use client'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export default function PdfButton({ targetId = 'dashboard-content' }) {
  const handlePdf = async () => {
    const element = document.getElementById(targetId)
    if (!element) return alert('Dashboard not found')

    const canvas = await html2canvas(element, { scale: 2, useCORS: true })
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'px',
      format: [canvas.width, canvas.height]
    })
    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height)
    pdf.save('financial-dashboard.pdf')
  }

  return <button onClick={handlePdf} className="px-4 py-2 rounded bg-slate-800 text-white">Download PDF</button>
}
