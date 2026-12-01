import React from 'react'

function Button({
    children,
    type = 'button',
    bgColor = 'bg-indigo-600 hover:bg-indigo-700',
    textColor = 'text-white',
    className = '',
    ...props
}) {
    return (
        <button
            className={`px-5 py-2.5 rounded-xl font-semibold text-sm shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${bgColor} ${textColor} ${className}`}
            type={type}
            {...props}
        >
            {children}
        </button>
    )
}

export default Button
