export const LoadingSkeleton = () => {
  return (
    <div className="flex gap-4 p-4 overflow-x-auto">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex-shrink-0 w-80">
          <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded-lg mb-4 animate-pulse" />
          <div className="space-y-3">
            {[1, 2, 3].map((j) => (
              <div key={j} className="h-24 bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export const BoardLoadingSkeleton = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto p-6">
        <div className="h-16 bg-gray-200 dark:bg-gray-700 rounded-lg mb-6 animate-pulse" />
        <LoadingSkeleton />
      </div>
    </div>
  );
};
