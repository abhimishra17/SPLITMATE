function Card({ title, subtitle, action, children, className = '' }) {
    return (
        <div className={`rounded-2xl bg-white border border-slate-200 shadow-sm p-6 ${className}`}>
            {(title || subtitle || action) && (
                <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                        {title && <h2 className="text-base font-semibold text-slate-900">{title}</h2>}
                        {subtitle && <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>}
                    </div>
                    {action && <div>{action}</div>}
                </div>
            )}
            {children}
        </div>
    )
}

export default Card