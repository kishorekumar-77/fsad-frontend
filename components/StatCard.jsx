import { motion } from 'framer-motion';

function StatCard({ label, value, sublabel, tone = 'brand' }) {
  const toneClasses =
    tone === 'brand'
      ? 'text-brand-300'
      : tone === 'blue'
      ? 'text-sky-300'
      : 'text-amber-300';

  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="glass-panel rounded-2xl px-4 py-3 sm:px-5 sm:py-4"
    >
      <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400 mb-1">
        {label}
      </p>
      <p className={`text-xl sm:text-2xl font-semibold ${toneClasses}`}>
        {value}
      </p>
      {sublabel && (
        <p className="mt-1 text-xs text-slate-400 truncate">{sublabel}</p>
      )}
    </motion.div>
  );
}

export default StatCard;

