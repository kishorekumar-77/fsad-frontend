import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Bars3Icon,
  XMarkIcon,
  HomeIcon,
  BookOpenIcon,
  LightBulbIcon,
  ChartBarIcon,
  UserCircleIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';
import { useState } from 'react';
import { LeafIcon } from '../components/icons/LeafIcon';

const navItems = [
  { to: '/dashboard', label: 'User Dashboard', icon: HomeIcon },
  { to: '/lessons', label: 'Lessons', icon: BookOpenIcon },
  { to: '/projects', label: 'Project Ideas', icon: LightBulbIcon },
  { to: '/progress', label: 'Progress Tracker', icon: ChartBarIcon },
  { to: '/admin', label: 'Admin Dashboard', icon: ShieldCheckIcon }
];

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -260 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="hidden lg:flex lg:flex-col w-64 border-r border-slate-800 bg-slate-950/90 backdrop-blur-xl"
      >
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-800/80">
          <LeafIcon className="h-8 w-8 text-brand-400" />
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-brand-300/80">
              Sustainable
            </p>
            <p className="text-sm font-semibold text-slate-50">
              Living Platform
            </p>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-thin">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-brand-500/10 text-brand-200 border border-brand-500/40 shadow-[0_0_0_1px_rgba(34,197,94,0.35)]'
                    : 'text-slate-300 hover:text-slate-50 hover:bg-slate-800/60'
                }`
              }
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="px-4 py-4 border-t border-slate-800/80 flex items-center gap-3 text-sm text-slate-300">
          <UserCircleIcon className="h-8 w-8 text-slate-400" />
          <div>
            <p className="font-medium">Alex Green</p>
            <p className="text-xs text-slate-400">Eco Learner</p>
          </div>
        </div>
      </motion.aside>

      {/* Mobile sidebar */}
      <div className="lg:hidden fixed inset-x-0 top-0 z-40 flex items-center justify-between px-4 py-3 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/80">
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="inline-flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900/70 p-2 text-slate-200 hover:border-brand-500/70"
        >
          <Bars3Icon className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          <LeafIcon className="h-6 w-6 text-brand-400" />
          <span className="text-sm font-semibold">Sustainable Living</span>
        </div>
      </div>
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div
            className="absolute inset-0 bg-slate-950/80"
            onClick={() => setSidebarOpen(false)}
          />
          <motion.div
            initial={{ x: -260 }}
            animate={{ x: 0 }}
            exit={{ x: -260 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative z-50 w-64 h-full bg-slate-950 border-r border-slate-800/80 flex flex-col"
          >
            <div className="flex items-center justify-between px-4 py-4 border-b border-slate-800/80">
              <div className="flex items-center gap-2">
                <LeafIcon className="h-6 w-6 text-brand-400" />
                <span className="text-sm font-semibold">
                  Sustainable Living
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="rounded-full p-1 hover:bg-slate-800"
              >
                <XMarkIcon className="h-5 w-5 text-slate-300" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-thin">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-brand-500/10 text-brand-200 border border-brand-500/40'
                        : 'text-slate-300 hover:text-slate-50 hover:bg-slate-800/60'
                    }`
                  }
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </nav>
          </motion.div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col lg:pl-0">
        <header className="hidden lg:flex items-center justify-between px-8 py-5 border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-xl">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
              {location.pathname === '/admin'
                ? 'Admin dashboard'
                : 'Learner workspace'}
            </p>
            <h1 className="text-xl font-semibold tracking-tight text-slate-50">
              {location.pathname === '/admin'
                ? 'Admin Sustainability Hub'
                : 'Sustainable Living Education Platform'}
            </h1>
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Eco streak: 14 days
            </span>
          </div>
        </header>

        <main className="flex-1 px-4 pt-16 pb-6 sm:px-6 lg:px-8 lg:pt-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="max-w-6xl mx-auto space-y-6"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;

