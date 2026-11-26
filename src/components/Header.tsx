export default function Header() {
  return (
    <header className="flex items-center justify-between py-4 px-2">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center shadow-lg shadow-violet-500/30">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.5m-7.5 0h1.5m14 0H9m12 0a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            NEET MDS Prep Guide
          </h1>
          <p className="text-xs text-zinc-500">Spaced Repetition Learning</p>
        </div>
      </div>
      <div className="text-xs text-zinc-600 bg-zinc-800/50 px-3 py-1 rounded-full border border-zinc-700">
        Active Development
      </div>
    </header>
  );
}
