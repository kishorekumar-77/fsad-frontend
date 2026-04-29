import { motion } from 'framer-motion';
import { ClockIcon, PlayCircleIcon } from '@heroicons/react/24/outline';

function LessonCard({ lesson }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.15 }}
      className="glass-panel rounded-2xl p-4 sm:p-5 flex flex-col gap-3"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-brand-300/80 mb-1">
            {lesson.category}
          </p>
          <h3 className="text-sm sm:text-base font-semibold text-slate-50">
            {lesson.title}
          </h3>
        </div>
        <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 text-[10px] font-medium">
          {lesson.level}
        </span>
      </div>
      <p className="text-xs sm:text-sm text-slate-300 line-clamp-3">
        {lesson.description}
      </p>
      <div className="flex items-center justify-between text-xs text-slate-400 mt-auto pt-2">
        <div className="flex items-center gap-2">
          <ClockIcon className="h-4 w-4" />
          <span>{lesson.duration}</span>
        </div>
        <button className="inline-flex items-center gap-1 rounded-full bg-slate-800/80 px-2 py-1 text-[11px] font-medium text-slate-100 hover:bg-slate-700/80">
          <PlayCircleIcon className="h-4 w-4 text-brand-300" />
          Start lesson
        </button>
      </div>
    </motion.div>
  );
}

export default LessonCard;

