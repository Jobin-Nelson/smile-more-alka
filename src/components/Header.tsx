import Button from "./Button";

type HeaderProps = {
  totalDueCount: number;
  studyMode: "manual" | "sr";
  onEnterSrMode: () => void;
  onExitSrMode: () => void;
};

export default function Header({
  totalDueCount,
  studyMode,
  onEnterSrMode,
  onExitSrMode,
}: HeaderProps) {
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
      <div className="flex items-center gap-3">
        {studyMode === "sr" ? (
          <div className="flex items-center gap-2">
            <span className="text-xs text-violet-300 bg-violet-900/30 px-2 py-1 rounded-full border border-violet-500/30">
              SR Session Active
            </span>
            <Button variant="ghost" onClick={onExitSrMode} className="text-sm">
              Exit SR
            </Button>
          </div>
        ) : totalDueCount > 0 ? (
          <Button onClick={onEnterSrMode} className="gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>Study Due</span>
            <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">
              {totalDueCount}
            </span>
          </Button>
        ) : (
          <div className="text-xs text-zinc-600 bg-zinc-800/50 px-3 py-1 rounded-full border border-zinc-700">
            Active Development
          </div>
        )}
      </div>
    </header>
  );
}
