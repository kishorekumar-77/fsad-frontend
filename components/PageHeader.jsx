function PageHeader({ title, description, badge }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div>
        {badge && (
          <span className="inline-flex items-center rounded-full bg-slate-900/80 border border-slate-700 px-2 py-0.5 text-[10px] font-medium text-slate-300 mb-1">
            {badge}
          </span>
        )}
        <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-slate-50">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-xs sm:text-sm text-slate-400 max-w-xl">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

export default PageHeader;

