import { STEPS } from '@/constants/pipeline';
import type { StepId } from '@/utils/resolveInitialStep';

interface PipelinePaginationProps {
  step: StepId;
  maxStep: StepId | null;
  onChange(step: StepId): void;
}

export function PipelinePagination({ step, maxStep, onChange }: PipelinePaginationProps) {
  const maxIndex = STEPS.findIndex((s) => s.id === maxStep);
  const currentIndex = STEPS.findIndex((s) => s.id === step);

  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-xl border bg-card/40 backdrop-blur">
      {STEPS.map((item, index) => {
        const isActive = index === currentIndex;
        const isAccessible = index <= maxIndex;

        return (
          <button
            key={item.id}
            disabled={!isAccessible}
            onClick={() => isAccessible && onChange(item.id)}
            className={`
              relative flex items-center justify-center
              h-9 w-9 rounded-full text-sm font-medium
              transition-all duration-200
              
              ${
                isActive
                  ? 'bg-primary text-primary-foreground shadow-md scale-105'
                  : isAccessible
                    ? 'bg-muted hover:bg-muted/80 text-foreground'
                    : 'bg-muted/30 text-muted-foreground cursor-not-allowed opacity-50'
              }
            `}
          >
            {index + 1}

            {/* 🔥 Active Glow Ring */}
            {isActive && (
              <span className="absolute inset-0 rounded-full ring-2 ring-primary/40 animate-pulse" />
            )}
          </button>
        );
      })}
    </div>
  );
}
