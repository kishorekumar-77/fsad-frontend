import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LeafIcon } from '../components/icons/LeafIcon';

function AuthLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-900">
      <div className="hidden lg:flex w-1/2 items-center justify-center p-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-md text-slate-50"
        >
          <div className="flex items-center gap-3 mb-6">
            <LeafIcon className="h-9 w-9 text-brand-400" />
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-brand-300/80">
                Sustainable Living
              </p>
              <p className="text-lg font-semibold text-slate-50">
                Education Platform
              </p>
            </div>
          </div>
          <h1 className="text-4xl font-semibold tracking-tight mb-4">
            Learn. Act. Track.{' '}
            <span className="text-brand-300">Transform your impact.</span>
          </h1>
          <p className="text-slate-300 leading-relaxed mb-8">
            Explore interactive lessons, real-world project ideas, and a
            personalized progress tracker to help you build a more sustainable
            lifestyle—one small habit at a time.
          </p>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div className="glass-panel rounded-2xl p-4">
              <p className="text-xs text-slate-400">Active learners</p>
              <p className="text-xl font-semibold text-brand-300">2,340+</p>
            </div>
            <div className="glass-panel rounded-2xl p-4">
              <p className="text-xs text-slate-400">Lessons completed</p>
              <p className="text-xl font-semibold text-brand-300">18k</p>
            </div>
            <div className="glass-panel rounded-2xl p-4">
              <p className="text-xs text-slate-400">Avg. footprint saved</p>
              <p className="text-xl font-semibold text-brand-300">23%</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="flex items-center justify-between mb-8">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium bg-slate-900/60 border border-slate-800 text-slate-200 hover:border-brand-500/60 transition-colors"
            >
              <LeafIcon className="h-4 w-4 text-brand-400" />
              Sustainable Living
            </Link>
            <div className="flex gap-2 text-xs bg-slate-900/60 border border-slate-800 rounded-full p-1">
              <Link
                to="/login"
                className={`px-3 py-1 rounded-full transition-colors ${
                  location.pathname === '/login'
                    ? 'bg-slate-700 text-slate-50'
                    : 'text-slate-300 hover:text-slate-100'
                }`}
              >
                Login
              </Link>
              <Link
                to="/register"
                className={`px-3 py-1 rounded-full transition-colors ${
                  location.pathname === '/register'
                    ? 'bg-brand-500 text-white'
                    : 'text-slate-300 hover:text-slate-100'
                }`}
              >
                Register
              </Link>
            </div>
          </div>

          <div className="glass-panel rounded-3xl px-6 py-8 sm:px-8 sm:py-10">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;

