// Quality Rating Component
// UI for SM-2 quality rating selection (Again, Hard, Good, Easy)

import type { QualityRating, QualityOption } from "../types/spaced-repetition";

type QualityRatingProps = {
  onRate: (quality: QualityRating) => void;
  isVisible: boolean;
};

// Quality options for UI (4 buttons)
const QUALITY_OPTIONS: QualityOption[] = [
  { quality: 1, label: "Again", description: "< 1 min", color: "red" },
  { quality: 3, label: "Hard", description: "< 10 min", color: "orange" },
  { quality: 4, label: "Good", description: "< 1 day", color: "blue" },
  { quality: 5, label: "Easy", description: "4+ days", color: "green" },
];

// Color variants
const COLOR_CLASSES: Record<QualityOption["color"], string> = {
  red: "bg-red-600 hover:bg-red-500 border-red-500",
  orange: "bg-orange-600 hover:bg-orange-500 border-orange-500",
  blue: "bg-blue-600 hover:bg-blue-500 border-blue-500",
  green: "bg-green-600 hover:bg-green-500 border-green-500",
};

export default function QualityRating({
  onRate,
  isVisible,
}: QualityRatingProps) {
  if (!isVisible) return null;

  return (
    <div className="mt-4 p-4 border-t border-zinc-700 animate-slide-in">
      <p className="text-sm text-zinc-400 mb-3 text-center">
        How well did you remember?
      </p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {QUALITY_OPTIONS.map((option) => (
          <button
            key={option.quality}
            className={`${COLOR_CLASSES[option.color]} text-white font-medium py-3 px-3 rounded-lg transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-zinc-900 flex flex-col items-center`}
            onClick={() => onRate(option.quality)}
          >
            <span className="font-semibold">{option.label}</span>
            <span className="text-xs opacity-80 mt-0.5 whitespace-nowrap">
              {option.description}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
