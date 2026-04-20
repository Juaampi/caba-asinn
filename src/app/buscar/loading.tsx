export default function SearchLoading() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="animate-pulse space-y-6">
        <div className="h-32 rounded-[2rem] bg-white/70" />
        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="h-80 rounded-[2rem] bg-white/70" />
          <div className="space-y-6">
            <div className="h-80 rounded-[2rem] bg-white/70" />
            <div className="h-80 rounded-[2rem] bg-white/70" />
          </div>
        </div>
      </div>
    </main>
  );
}
