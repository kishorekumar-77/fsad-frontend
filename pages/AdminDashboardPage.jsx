import { useEffect, useState } from 'react';
import {
  PlusCircleIcon,
  ArrowTrendingUpIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import { addLesson, fetchEngagement } from '../services/adminService';

function AdminDashboardPage() {
  const [engagement, setEngagement] = useState(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Renewable Energy');
  const [level, setLevel] = useState('Beginner');
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    fetchEngagement().then(setEngagement);
  }, []);

  const handleAddLesson = async (e) => {
    e.preventDefault();
    setAdding(true);
    try {
      await addLesson({
        title,
        category,
        level,
        duration: '15 min',
        description: 'New sustainability resource added by admin.'
      });
      setTitle('');
    } finally {
      setAdding(false);
    }
  };

  if (!engagement) return null;

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Admin"
        title="Admin engagement dashboard"
        description="Monitor user engagement, update sustainability resources, and add new lessons to the platform."
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard
          label="Active learners"
          value={engagement.activeUsers.toLocaleString()}
          sublabel="Users who engaged in the last 30 days."
        />
        <StatCard
          label="Weekly lesson starts"
          value={engagement.weeklyLessonStarts.toLocaleString()}
          sublabel="New lessons started across all users."
          tone="blue"
        />
        <StatCard
          label="Completion rate"
          value={`${engagement.completionRate}%`}
          sublabel="Average completion across all lessons."
          tone="amber"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="glass-panel rounded-2xl p-4 sm:p-5 space-y-4">
          <h3 className="text-sm font-semibold text-slate-50 flex items-center gap-2">
            <ArrowTrendingUpIcon className="h-5 w-5 text-emerald-300" />
            Engagement highlights
          </h3>
          <ul className="list-disc list-inside text-xs sm:text-sm text-slate-300 space-y-2">
            <li>
              Top-performing lesson:{' '}
              <span className="font-medium text-slate-100">
                {engagement.topLesson}
              </span>
            </li>
            <li>
              Most popular category:{' '}
              <span className="font-medium text-slate-100">
                {engagement.mostPopularCategory}
              </span>
            </li>
            <li>
              Consider creating more intermediate content in this category to
              keep learners challenged.
            </li>
          </ul>
        </div>

        <div className="glass-panel rounded-2xl p-4 sm:p-5 space-y-4">
          <h3 className="text-sm font-semibold text-slate-50 flex items-center gap-2">
            <PlusCircleIcon className="h-5 w-5 text-brand-300" />
            Add new lesson
          </h3>
          <form onSubmit={handleAddLesson} className="space-y-3 text-xs">
            <div className="space-y-1.5">
              <label className="font-medium text-slate-200">Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs sm:text-sm text-slate-50 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/70 focus:border-brand-500"
                placeholder="e.g. Intro to urban gardening"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="font-medium text-slate-200">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs sm:text-sm text-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-500/70 focus:border-brand-500"
                >
                  <option>Renewable Energy</option>
                  <option>Waste Reduction</option>
                  <option>Eco Lifestyle</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="font-medium text-slate-200">Level</label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs sm:text-sm text-slate-50 focus:outline-none focus:ring-2 focus:ring-brand-500/70 focus:border-brand-500"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
            </div>
            <button
              type="submit"
              disabled={adding}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-emerald-500 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 hover:from-brand-400 hover:to-emerald-400 disabled:opacity-70 disabled:cursor-not-allowed transition-colors"
            >
              <UserGroupIcon className="h-4 w-4" />
              {adding ? 'Adding lesson...' : 'Add lesson'}
            </button>
            <p className="text-[11px] text-slate-500">
              This form updates in-memory data only. In a real app, it would
              call your backend API.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboardPage;

