function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-6">
      <div className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-sm p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-10 w-10 rounded-xl bg-emerald-600 text-white font-bold flex items-center justify-center text-lg">
            S
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">SplitMate</h1>
            <p className="text-sm text-slate-500">Expense Sharing Web Application</p>
          </div>
        </div>

        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 mb-6">
          <p className="text-sm font-semibold text-emerald-800">
            US-01 Setup Complete
          </p>
          <p className="text-sm text-emerald-700 mt-1">
            React, Vite, and Tailwind CSS are up and running.
          </p>
        </div>

        <ul className="space-y-2 text-sm text-slate-600">
          <li className="flex items-center justify-between py-1.5 border-b border-slate-100">
            <span>Frontend</span>
            <span className="font-medium text-slate-900">React + Vite + Tailwind CSS</span>
          </li>
          <li className="flex items-center justify-between py-1.5 border-b border-slate-100">
            <span>Backend</span>
            <span className="font-medium text-slate-900">Spring Boot 3.4 + Java 21</span>
          </li>
          <li className="flex items-center justify-between py-1.5">
            <span>Database</span>
            <span className="font-medium text-slate-900">PostgreSQL 17 (US-03)</span>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default App
