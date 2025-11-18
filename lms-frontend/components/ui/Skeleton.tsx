export const Skeleton = ({ className = '' }: { className?: string }) => {
  return (
    <div className={`animate-pulse bg-gradient-to-r from-[var(--grey-200)] via-[var(--grey-100)] to-[var(--grey-200)] rounded-lg ${className}`}></div>
  );
};

export const CourseCardSkeleton = () => {
  return (
    <div className="card card-glass p-6 animate-scaleIn">
      <div className="flex items-center justify-between mb-3">
        <Skeleton className="h-5 w-20" />
        <Skeleton className="h-4 w-16 rounded-full" />
      </div>
      <Skeleton className="h-6 w-3/4 mb-3" />
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-5/6 mb-4" />
      <div className="flex items-center gap-2 mb-4 pb-4 border-b border-[var(--border)]">
        <Skeleton className="h-4 w-4 rounded" />
        <Skeleton className="h-4 w-24" />
      </div>
      <Skeleton className="h-10 w-full rounded-lg" />
    </div>
  );
};

export const ChapterListSkeleton = () => {
  return (
    <div className="space-y-3">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="card card-glass p-4 animate-fadeIn" style={{ animationDelay: `${i * 0.05}s` }}>
          <div className="flex items-center gap-3">
            <Skeleton className="h-7 w-7 rounded-full" />
            <Skeleton className="h-5 w-2/3" />
          </div>
        </div>
      ))}
    </div>
  );
};
