import { motion } from 'framer-motion';

function ProgressBar({ label, value, color = 'brand' }) {
  const colorClasses =
    color === 'brand'
      ? 'from-brand-400 to-emerald-500'
      : color === 'blue'
      ? 'from-sky-400 to-cyan-500'
      : 'from-amber-400 to-orange-500';

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-slate-300">
        <span>{label}</span>
        <span className="font-medium text-slate-100">{value}%</span>
      </div>
      <div className="h-2 w-full rounded-full bg-slate-800/80 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className={`h-full rounded-full bg-gradient-to-r ${colorClasses}`}
        />
      </div>
    </div>
  );
}

export default ProgressBar;

