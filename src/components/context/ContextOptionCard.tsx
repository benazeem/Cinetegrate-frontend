import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { ContextProfile } from '@/services/contextProfileApi';

interface ContextOptionCardProps {
  context: ContextProfile;
  isCurrent: boolean;
  onUse?: () => void;
  isLoading?: boolean;
  buttonLabel?: string;
}

export function ContextOptionCard({
  context,
  isCurrent,
  onUse,
  isLoading = false,
  buttonLabel = 'Use',
}: ContextOptionCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`border rounded-md px-4 py-3 ${
        isCurrent ? 'border-primary/50 bg-primary/5' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium">{context.name}</span>
            {isCurrent ? (
              <Badge variant="outline" className="text-xs">
                Current
              </Badge>
            ) : null}
          </div>

          <div className="flex gap-1 flex-wrap mt-1">
            <Badge variant="secondary" className="text-xs">
              {context.genre}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {context.mood}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {context.style}
            </Badge>
            <Badge variant="secondary" className="text-xs">
              {context.environment.type}
            </Badge>
          </div>

          {context.description ? (
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
              {context.description}
            </p>
          ) : null}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setExpanded((v) => !v)}
            className="px-2"
            title={expanded ? 'Collapse' : 'Expand'}
          >
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
          {onUse && !isCurrent ? (
            <Button size="sm" variant="secondary" onClick={onUse} disabled={isLoading}>
              {buttonLabel}
            </Button>
          ) : null}
        </div>
      </div>

      {expanded ? (
        <div className="mt-3 space-y-3 border-t pt-3 text-xs">
          <div className="grid grid-cols-2 gap-x-4 gap-y-1">
            {context.narrativeScope ? (
              <div>
                <span className="text-muted-foreground">Narrative Scope: </span>
                <span>{context.narrativeScope}</span>
              </div>
            ) : null}
            <div>
              <span className="text-muted-foreground">Camera Motion: </span>
              <span>{context.environment.cameraMotion}</span>
            </div>
            {context.environment.description ? (
              <div className="col-span-2">
                <span className="text-muted-foreground">Environment: </span>
                <span>{context.environment.description}</span>
              </div>
            ) : null}
          </div>

          {context.worldRules ? (
            <div>
              <p className="text-muted-foreground font-medium mb-0.5">World Rules</p>
              <p className="whitespace-pre-wrap">{context.worldRules}</p>
            </div>
          ) : null}

          {context.narrativeConstraints ? (
            <div>
              <p className="text-muted-foreground font-medium mb-0.5">Narrative Constraints</p>
              <p className="whitespace-pre-wrap">{context.narrativeConstraints}</p>
            </div>
          ) : null}

          {context.characters && context.characters.length > 0 ? (
            <div>
              <p className="text-muted-foreground font-medium mb-1">
                Characters ({context.characters.length})
              </p>
              <div className="space-y-1">
                {context.characters.map((char) => (
                  <div key={char.name} className="border rounded px-2 py-1">
                    <span className="font-medium">{char.name}</span>
                    {char.description ? (
                      <span className="text-muted-foreground ml-2">{char.description}</span>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {context.forbiddenElements && context.forbiddenElements.length > 0 ? (
            <div>
              <p className="text-muted-foreground font-medium mb-1">Forbidden Elements</p>
              <div className="flex flex-wrap gap-1">
                {context.forbiddenElements.map((el) => (
                  <Badge
                    key={el.label}
                    variant={el.severity === 'hard' ? 'destructive' : 'outline'}
                    className="text-xs"
                  >
                    {el.label}
                  </Badge>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
