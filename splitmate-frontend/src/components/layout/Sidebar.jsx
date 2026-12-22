import { NavLink } from 'react-router-dom'

const navItems = [
    { to: '/', label: 'Dashboard', end: true },
    { to: '/groups', label: 'Groups' },
    { to: '/expenses', label: 'Expenses' },
    { to: '/balances', label: 'Balances' },
    { to: '/activity', label: 'Activity' },
    { to: '/profile', label: 'Profile' },
]

function Sidebar({ isOpen, onClose }) {
    const linkClass = ({ isActive }) =>
        `flex items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${isActive
            ? 'bg-emerald-50 text-emerald-700'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        }`

    return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 z-20 bg-slate-900/40 md:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-200 md:static md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                <div className="h-16 px-6 flex items-center justify-between border-b border-slate-200">
                    <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-lg bg-emerald-600 text-white font-bold flex items-center justify-center text-sm">
                            S
                        </div>
                        <span className="font-bold text-lg tracking-tight text-slate-900">SplitMate</span>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="md:hidden text-slate-500 hover:text-slate-800 text-sm cursor-pointer"
                    >
                        Close
                    </button>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            onClick={onClose}
                            className={linkClass}
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-200 text-xs text-slate-500">
                    SplitMate v0.1 &bull; Fintech Workspace
                </div>
            </aside>
        </>
    )
}

export default Sidebar