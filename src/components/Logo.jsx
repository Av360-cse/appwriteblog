import React from 'react'

function Logo({ width = '140px', dark = false }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none" style={{ minWidth: width }}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-sm"
      >
        <defs>
          <linearGradient id="megaBlogGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill="url(#megaBlogGrad)" />
        {/* Stylized fountain nib / story page */}
        <path
          d="M20 8L29 19L24.5 29.5H15.5L11 19L20 8Z"
          fill="white"
          fillOpacity="0.95"
        />
        <path
          d="M20 8V19.5"
          stroke="#4F46E5"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="20" cy="21" r="2.2" fill="#4F46E5" />
        <path
          d="M15 32.5H25"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.9"
        />
      </svg>
      <span className={`text-xl font-extrabold tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
        Mega<span className="text-indigo-500">Blog</span>
      </span>
    </div>
  )
}

export default Logo
