# Financial Dashboard - Next.js 14 (App Router) assignment

## Features
- Next.js 14 app router, Tailwind CSS for styling.
- Mock API at `/api/data`.
- Dashboard UI with AUM/SIP cards, stat cards, bubble/bar/line/multi-line charts.
- Time filter buttons that fetch data.
- Dark mode toggle (persisted in localStorage).
- PDF export button (client-side) using `html2canvas` + `jspdf`.
- Responsive design with mobile/tablet/desktop layout.
- Loading skeletons for charts.

## Setup
1. Install dependencies:
```bash
npm install
```
2. Run dev server:
```bash
npm run dev
```
Open http://localhost:3000

## Build
```bash
npm run build
npm run start
```

## Capacitor (Android/iOS) — quick steps
1. Install Capacitor globally & add plugin:
```bash
npm install --save @capacitor/core @capacitor/cli
npx cap init financial-dashboard com.example.financialdashboard
```
2. Build Next app and export a static build or host it and point Capacitor `server.url`.
3. Add mobile platforms:
```bash
npx cap add android
npx cap add ios
```
4. Sync and open native IDE:
```bash
npm run build
npx cap copy
npx cap open android
```

## Links / References
- Next.js (App Router): https://nextjs.org/docs/app
- Tailwind CSS: https://tailwindcss.com/docs
- Chart.js: https://www.chartjs.org/
- react-chartjs-2: https://github.com/reactchartjs/react-chartjs-2
- html2canvas: https://html2canvas.hertzen.com/
- jsPDF: https://github.com/parallax/jsPDF
- Capacitor docs: https://capacitorjs.com/docs
