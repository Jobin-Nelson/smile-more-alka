// Quality Rating Component
// UI for SM-2 quality rating selection (Again, Hard, Good, Easy)

import type { QualityRating, QualityOption } from "../types/spaced-repetition";
import Button from "./Button";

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

// Color variants for Button
const COLOR_VARIANTS: Record<QualityOption["color"], string> = {
  red: "bg-red-600 hover:bg-red-500",
  orange: "bg-orange-600 hover:bg-orange-500",
  blue: "bg-blue-600 hover:bg-blue-500",
  green: "bg-green-600 hover:bg-green-500",
};

export default function QualityRating({
  onRate,
  isVisible,
}: QualityRatingProps) {
  if (!isVisible) return null;

  return (
    <div className="mt-4 p-4 border-t border-zinc-700">
      <p className="text-sm text-zinc-400 mb-3 text-center">
        How well did you remember?
      </p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {QUALITY_OPTIONS.map((option) => (
          <Button
            key={option.quality}
            variant="ghost-destructive"
            className={`${COLOR_VARIANTS[option.color]} text-white h-auto py-3`}
            onClick={() => onRate(option.quality)}
          >
            <div className="font-medium">{option.label}</div>
            <div className="text-xs opacity-80">{option.description}</div>
          </Button>
        ))}
      </div>
    </div>
  );
}
