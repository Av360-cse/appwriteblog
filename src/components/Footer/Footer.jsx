import React from 'react'
import { Link } from 'react-router-dom'
import Logo from '../Logo'

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Link to="/" className="inline-block mb-4">
                <Logo dark />
              </Link>
              <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
                A modern space to write thoughtful stories, share technical guides, and publish ideas with the world.
              </p>
            </div>
            <p className="text-xs text-slate-500 mt-6">
              &copy; {new Date().getFullYear()} MegaBlog. All rights reserved.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Platform
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link className="text-slate-300 hover:text-white transition-colors" to="/">
                  Home
                </Link>
              </li>
              <li>
                <Link className="text-slate-300 hover:text-white transition-colors" to="/all-posts">
                  All Posts
                </Link>
              </li>
              <li>
                <Link className="text-slate-300 hover:text-white transition-colors" to="/add-post">
                  Write a Story
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Account
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link className="text-slate-300 hover:text-white transition-colors" to="/login">
                  Sign In
                </Link>
              </li>
              <li>
                <Link className="text-slate-300 hover:text-white transition-colors" to="/signup">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Legals
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link className="text-slate-300 hover:text-white transition-colors" to="/">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link className="text-slate-300 hover:text-white transition-colors" to="/">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link className="text-slate-300 hover:text-white transition-colors" to="/">
                  Licensing
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
