import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="max-w-md mx-auto text-center rounded-2xl bg-white border border-slate-200 shadow-sm p-8">
      <p className="text-sm font-semibold text-emerald-600">404</p>
      <h1 className="text-2xl font-bold text-slate-900 mt-1">Page Not Found</h1>
      <p className="text-sm text-slate-600 mt-2">
        The page you requested does not exist.
      </p>
      <Link
        to="/"
        className="inline-block mt-5 px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700 transition-colors"
      >
        Back to Dashboard
      </Link>
    </div>
  )
}

export default NotFoundPage
