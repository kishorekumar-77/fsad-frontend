import StatCard from '../components/StatCard';
import ProgressBar from '../components/ProgressBar';
import PageHeader from '../components/PageHeader';
import { progressData } from '../services/mockData';

function UserDashboardPage() {
  const lessonsPercent = Math.round(
    (progressData.lessonsCompleted / progressData.totalLessons) * 100
  );

  return (
    <div className="space-y-6">
      <PageHeader
        badge="User dashboard"
        title="Your sustainability overview"
        description="Track your learning progress, see your estimated impact, and explore what to focus on next."
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Lessons completed"
          value={`${progressData.lessonsCompleted}/${progressData.totalLessons}`}
          sublabel="Keep your learning streak going."
        />
        <StatCard
          label="Estimated CO₂ saved"
          value={`${progressData.co2SavedKg} kg`}
          sublabel="Based on your completed actions."
          tone="blue"
        />
        <StatCard
          label="Water saved"
          value={`${progressData.waterSavedLiters} L`}
          sublabel="From low-impact lifestyle changes."
          tone="amber"
        />
        <StatCard
          label="Learning completion"
          value={`${lessonsPercent}%`}
          sublabel="Across all sustainability modules."
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="glass-panel rounded-2xl p-4 sm:p-5 space-y-4">
          <h3 className="text-sm font-semibold text-slate-50">
            Category progress
          </h3>
          <div className="space-y-3">
            {progressData.categories.map((cat) => (
              <ProgressBar key={cat.id} label={cat.label} value={cat.value} />
            ))}
          </div>
        </div>
        <div className="glass-panel rounded-2xl p-4 sm:p-5 space-y-4">
          <h3 className="text-sm font-semibold text-slate-50">
            Weekly footprint trend
          </h3>
          <p className="text-xs text-slate-400">
            Lower is better. Each point represents your relative footprint
            compared to your starting week.
          </p>
          <div className="mt-2 h-32 sm:h-36 flex items-end gap-1.5">
            {progressData.weeklyFootprint.map((value, index) => (
              <div
                key={index}
                className="flex-1 flex flex-col items-center justify-end gap-1"
              >
                <div
                  className="w-full rounded-full bg-gradient-to-t from-slate-800 to-brand-400"
                  style={{ height: `${value}%` }}
                />
                <span className="text-[10px] text-slate-500">
                  W{index + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDashboardPage;

