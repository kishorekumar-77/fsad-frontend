import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import ProgressBar from '../components/ProgressBar';
import StatCard from '../components/StatCard';
import { fetchProgress } from '../services/progressService';

function ProgressTrackerPage() {
  const [progress, setProgress] = useState(null);

  useEffect(() => {
    fetchProgress().then(setProgress);
  }, []);

  if (!progress) return null;

  const lessonsPercent = Math.round(
    (progress.lessonsCompleted / progress.totalLessons) * 100
  );

  return (
    <div className="space-y-6">
      <PageHeader
        badge="Tracker"
        title="Progress tracker"
        description="Visualize your eco-friendly habits and learning progress. Use this view to decide your next focus area."
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard
          label="Lessons completed"
          value={`${progress.lessonsCompleted}/${progress.totalLessons}`}
          sublabel="Complete 3 more to unlock the next badge."
        />
        <StatCard
          label="CO₂ saved (estimate)"
          value={`${progress.co2SavedKg} kg`}
          sublabel="Compared to your starting baseline."
          tone="blue"
        />
        <StatCard
          label="Water saved"
          value={`${progress.waterSavedLiters} L`}
          sublabel="From home and lifestyle changes."
          tone="amber"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="glass-panel rounded-2xl p-4 sm:p-5 space-y-4">
          <h3 className="text-sm font-semibold text-slate-50">
            Learning progress
          </h3>
          <ProgressBar label="Overall completion" value={lessonsPercent} />
          <div className="space-y-3 mt-4">
            {progress.categories.map((cat) => (
              <ProgressBar
                key={cat.id}
                label={cat.label}
                value={cat.value}
                color={
                  cat.id === 'renewable'
                    ? 'blue'
                    : cat.id === 'waste'
                    ? 'brand'
                    : 'amber'
                }
              />
            ))}
          </div>
        </div>
        <div className="glass-panel rounded-2xl p-4 sm:p-5 space-y-4">
          <h3 className="text-sm font-semibold text-slate-50">
            Reflection prompts
          </h3>
          <ul className="list-disc list-inside text-xs sm:text-sm text-slate-300 space-y-2">
            <li>
              Which sustainability area shows the strongest progress for you
              this month? Why?
            </li>
            <li>
              Where is your progress slower, and what small habit change could
              move that bar by 10%?
            </li>
            <li>
              Who in your community could you invite to join your next project
              or lesson?
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ProgressTrackerPage;

