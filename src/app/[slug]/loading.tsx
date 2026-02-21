export default function CategoryLoading() {
  return (
    <main className="min-h-screen bg-background">
      <div className="pt-20 pb-16 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Back link skeleton */}
          <div className="h-4 w-16 bg-muted rounded mb-10 animate-pulse" />

          {/* Header skeleton */}
          <div className="flex items-start gap-4 mb-2">
            <div className="w-11 h-11 bg-muted rounded-lg animate-pulse shrink-0" />
            <div className="flex-1">
              <div className="h-8 w-48 bg-muted rounded animate-pulse" />
              <div className="h-4 w-72 bg-muted rounded mt-2 animate-pulse" />
            </div>
          </div>

          {/* Stats skeleton */}
          <div className="flex items-center justify-between mt-6 mb-10">
            <div className="h-3 w-40 bg-muted rounded animate-pulse" />
            <div className="h-3 w-32 bg-muted rounded animate-pulse" />
          </div>

          {/* Doubles display skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border border-border p-6 animate-pulse">
              <div className="h-6 w-8 bg-muted rounded mb-4" />
              <div className="h-6 w-32 bg-muted rounded mb-2" />
              <div className="h-4 w-full bg-muted rounded mb-4" />
              <div className="flex gap-2">
                <div className="h-5 w-20 bg-muted rounded" />
                <div className="h-5 w-20 bg-muted rounded" />
              </div>
            </div>
            <div className="border border-border p-6 animate-pulse">
              <div className="h-6 w-8 bg-muted rounded mb-4" />
              <div className="h-6 w-32 bg-muted rounded mb-2" />
              <div className="h-4 w-full bg-muted rounded mb-4" />
              <div className="flex gap-2">
                <div className="h-5 w-20 bg-muted rounded" />
                <div className="h-5 w-20 bg-muted rounded" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
