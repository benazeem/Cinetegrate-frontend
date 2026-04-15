import { Button } from '@/components/ui/button';
import type { SanitizedNarration } from '@/services/narrationApi';

type NarrationAccordionProps = {
  narrations: SanitizedNarration[];
  onActivate: (narrationId: string) => void | Promise<void>;
};

export function NarrationAccordion({ narrations, onActivate }: NarrationAccordionProps) {
  return (
    <div className="space-y-3 rounded-xl border bg-card p-4">
      <div>
        <h3 className="text-sm font-semibold">Narration versions</h3>
        <p className="text-xs text-muted-foreground">
          Activate the version you want to use for the current story.
        </p>
      </div>

      <div className="space-y-2">
        {narrations.map((narration) => (
          <div
            key={narration.id}
            className={`flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between ${
              narration.active ? 'border-primary/50 bg-primary/5' : 'border-border'
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-medium">
                <span>v{narration.version}</span>
                <span className="text-muted-foreground">{narration.source}</span>
                {narration.active && (
                  <span className="rounded-full border border-primary/40 px-2 py-0.5 text-[10px] uppercase tracking-wide text-primary">
                    Active
                  </span>
                )}
              </div>
              <div className="text-xs text-muted-foreground">
                {narration.totalDuration ? `${narration.totalDuration}s` : 'Duration unavailable'}
              </div>
            </div>

            {!narration.active ? (
              <Button
                onClick={() => onActivate(narration.id)}
                variant="outline"
                size="sm"
              >
                Set active
              </Button>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}