import { Link } from 'react-router-dom'

function Navbar({ onMenuClick }) {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 md:px-8 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="md:hidden rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          Menu
        </button>
        <span className="text-sm font-medium text-slate-500">
          Expense Sharing Workspace
        </span>
      </div>

      <Link
        to="/login"
        className="text-sm font-medium text-emerald-700 hover:text-emerald-800"
      >
        Login
      </Link>
    </header>
  )
}

export default Navbar

