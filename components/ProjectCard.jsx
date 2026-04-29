import { motion } from 'framer-motion';
import { LightBulbIcon, UsersIcon } from '@heroicons/react/24/outline';

function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.15 }}
      className="glass-panel rounded-2xl p-4 sm:p-5 space-y-3"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-slate-400 mb-1">
            {project.theme}
          </p>
          <h3 className="text-sm sm:text-base font-semibold text-slate-50">
            {project.title}
          </h3>
        </div>
        <LightBulbIcon className="h-6 w-6 text-amber-300" />
      </div>
      <p className="text-xs sm:text-sm text-slate-300 line-clamp-3">
        {project.description}
      </p>
      <div className="flex items-center justify-between text-[11px] text-slate-400">
        <span>{project.difficulty}</span>
        <div className="inline-flex items-center gap-1">
          <UsersIcon className="h-4 w-4" />
          <span>{project.impact}</span>
        </div>
      </div>
    </motion.div>
  );
}

export default ProjectCard;

