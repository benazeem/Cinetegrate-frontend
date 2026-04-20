import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import type { Scene } from '@/types/scene.types';

export type ImportanceLevel = 'low' | 'medium' | 'high';

interface SceneCardProps {
  scene: Scene;
  active?: boolean;
  isEditing: boolean;
  readOnly?: boolean;
  canFavourite?: boolean;
  isFavourite?: boolean;
  busyImage?: boolean;
  busyScene?: boolean;
  onChange?: (patch: Partial<Scene>) => void;
  onSave?: () => void;
  onCancel?: () => void;
  onRegenerateScene?: () => void;
  onGenerateImage?: (isRegenerate: boolean) => void;
  onToggleFavourite?: () => void;
}

export function SceneCard({
  scene,
  isEditing,
  readOnly = false,
  canFavourite = true,
  isFavourite = false,
  busyImage,
  busyScene,
  onChange,
  onSave,
  onCancel,
  onRegenerateScene,
  onGenerateImage,
  onToggleFavourite,
}: SceneCardProps) {
  const importance = scene.importance ?? 'low';
  const sceneNumber = scene.index ?? scene.order;
  const displayImageUrl = scene.imageUrl ?? scene.activeAsset?.url ?? null;

  const importanceLabel =
    importance === 'high'
      ? 'Key moment'
      : importance === 'medium'
        ? 'Important beat'
        : 'Background beat';

  const showEditControls = !readOnly;
  const showImageControls = !readOnly;

  const handleChange = (patch: Partial<Scene>) => {
    if (!readOnly && onChange) onChange(patch);
  };

  return (
    <Card className="border-border bg-card text-foreground" >
      <CardHeader className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="inline-flex h-5 min-w-[26px] items-center justify-center rounded-full bg-muted text-[11px] text-muted-foreground">
              #{sceneNumber}
            </span>
            <span>
              ~{scene.duration}s · {importanceLabel}
            </span>
          </div>
          <CardTitle className="text-sm md:text-base">
            {isEditing && !readOnly ? (
              <input
                title="Scene Title"
                value={scene.title}
                onChange={(e) => handleChange({ title: e.target.value })}
                className="w-full rounded-md bg-card border border-border px-2 py-1 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/60"
              />
            ) : (
              scene.title
            )}
          </CardTitle>
          <CardDescription className="text-[11px] text-muted-foreground">
            This scene and its frame will appear in the final video.
          </CardDescription>
        </div>

        {/* Importance + favourite */}
        <div className="flex flex-col md:items-end gap-2 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground/60">Importance:</span>
            {(['low', 'medium', 'high'] as ImportanceLevel[]).map((level) => {
              const selected = importance === level;
              const label =
                level === 'low'
                  ? 'Low'
                  : level === 'medium'
                    ? 'Medium'
                    : 'High';

              return (
                <button
                  key={level}
                  type="button"
                  disabled={!isEditing || readOnly}
                  onClick={() => handleChange({ importance: level })}
                  className={[
                    'px-2.5 py-1 rounded-full border text-[11px]',
                    selected
                      ? 'border-accent bg-accent/20 text-accent'
                      : 'border-border bg-card text-muted-foreground',
                    (!isEditing || readOnly) && 'opacity-60 cursor-not-allowed',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {canFavourite && (
            <button
              type="button"
              onClick={onToggleFavourite}
              className={[
                'inline-flex items-center gap-1 rounded-full border px-2.5 py-1',
                isFavourite
                  ? 'border-amber-400/70 bg-amber-400/10 text-amber-200'
                  : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-amber-300 hover:text-amber-200',
              ].join(' ')}
            >
              <span className="text-[10px]">
                {isFavourite ? 'In favourites' : 'Save to favourites'}
              </span>
              <span className="text-xs">{isFavourite ? '★' : '☆'}</span>
            </button>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Scene description */}
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-slate-200">
            Scene description
          </p>
          {isEditing && !readOnly ? (
            <Textarea
              value={scene.description}
              onChange={(e) => handleChange({ description: e.target.value })}
              rows={4}
              className="bg-slate-950/60 border-slate-700 text-xs md:text-sm text-slate-100 placeholder:text-slate-500 resize-y"
            />
          ) : (
            <p className="text-xs md:text-sm text-muted-foreground whitespace-pre-line">
              {scene.description}
            </p>
          )}
        </div>

        {/* Image prompt */}
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-slate-200">
            Image prompt for this scene
          </p>
          {isEditing && !readOnly ? (
            <Textarea
              value={scene.imagePrompt}
              onChange={(e) => handleChange({ imagePrompt: e.target.value })}
              rows={3}
              className="bg-slate-950/60 border-slate-700 text-xs md:text-sm text-slate-100 placeholder:text-slate-500 resize-y"
            />
          ) : (
            <p className="text-[11px] md:text-xs text-slate-400 whitespace-pre-line">
              {scene.imagePrompt}
            </p>
          )}
          <p className="text-[11px] text-slate-500">
            Used to generate the key frame for this beat.
          </p>
        </div>

        {/* Image box */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-slate-200">Scene image</p>
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-card flex items-center justify-center">
            {displayImageUrl ? (
              <>
                <img
                  src={displayImageUrl}
                  alt={scene.title}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/40 via-black/0 to-black/30" />
              </>
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 text-xs text-muted-foreground/60">
                <div className="h-9 w-9 rounded-full bg-muted flex items-center justify-center">
                  <span className="ml-px inline-block border-l-[9px] border-y-[5px] border-y-transparent border-l-muted-foreground" />
                </div>
                <p className="text-[11px] text-muted-foreground/60">
                  {readOnly
                    ? 'No image available for this scene.'
                    : 'No image yet — generate from prompt'}
                </p>
              </div>
            )}
            <span className="absolute right-2 top-2 rounded-full bg-black/40 px-2 py-0.5 text-[10px] text-foreground/80">
              {scene.imageStatus === 'generating'
                ? 'Generating…'
                : scene.imageStatus === 'ready'
                  ? 'Ready'
                  : scene.imageStatus === 'error'
                    ? 'Error'
                    : 'Not generated'}
            </span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {/* Scene editing buttons */}
          {showEditControls && (
            <>
              {isEditing ? (
                <>
                  <Button
                    type="button"
                    size="sm"
                    disabled={busyScene}
                    onClick={onSave}
                    className="rounded-full bg-accent hover:bg-accent/90 text-background text-xs px-4"
                  >
                    Save scene
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={onCancel}
                    className="rounded-full border-border bg-card text-foreground hover:bg-card/80 text-xs px-4"
                  >
                    Cancel
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    type="button"
                    size="sm"
                    onClick={onChange ? () => onChange({}) : undefined}
                    className="rounded-full bg-card/60 hover:bg-card text-foreground text-xs px-4"
                  >
                    Edit scene
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={busyScene}
                    onClick={onRegenerateScene}
                    className="rounded-full border-accent/60 text-accent hover:bg-card text-xs px-4"
                  >
                    {busyScene ? 'Regenerating…' : 'Regenerate scene'}
                  </Button>
                </>
              )}
            </>
          )}

          {/* Image buttons */}
          {showImageControls && onGenerateImage && (
            <>
              {scene.imageStatus === 'ready' ? (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={busyImage}
                  onClick={() => onGenerateImage(true)}
                  className="rounded-full border-accent/60 text-accent hover:bg-card text-xs px-4"
                >
                  {busyImage ? 'Regenerating image…' : 'Regenerate image'}
                </Button>
              ) : (
                <Button
                  type="button"
                  size="sm"
                  disabled={busyImage}
                  onClick={() => onGenerateImage(false)}
                  className="rounded-full bg-accent hover:bg-accent/90 text-background text-xs px-4"
                >
                  {busyImage ? 'Generating image…' : 'Generate image'}
                </Button>
              )}
            </>
          )}
        </div>

        <p className="text-[11px] text-muted-foreground/70">
          {readOnly
            ? 'Preview only. You can save this scene to favourites.'
            : 'Text defines the beat; images define how it looks on screen.'}
        </p>
      </CardFooter>
    </Card>
  );
}
