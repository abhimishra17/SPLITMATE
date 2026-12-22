function Button({ children, variant = 'primary', type = 'button', className = '', ...props }) {
    const variants = {
        primary: 'bg-emerald-600 text-white hover:bg-emerald-700 disabled:bg-emerald-300',
        secondary: 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50',
        danger: 'bg-red-600 text-white hover:bg-red-700 disabled:bg-red-300',
    }

    return (
        <button type={type} className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer disabled:cursor-not-allowed ${variants[variant]} ${className}`} {...props}>
            {children}
        </button>
    )

}

export default Button;