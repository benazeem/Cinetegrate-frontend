import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';

type NarrationSegmentCardProps = {
  segment: {
    startTime: number;
    endTime: number;
    duration: number;
    narration: string;
    character?: string;
    source?: 'ai' | 'manual';
  };
  isActive: boolean;
  onSelect: () => void;
  onNarrationChange: (value: string) => void;
  onStartChange: (value: number) => void;
  onEndChange: (value: number) => void;
};

export function NarrationSegmentCard({
  segment,
  isActive,
  onSelect,
  onNarrationChange,
  onStartChange,
  onEndChange,
}: NarrationSegmentCardProps) {
  return (
    <div
      onClick={onSelect}
      className={`relative rounded-xl overflow-hidden border transition cursor-pointer
      ${isActive ? 'border-cyan-500' : 'border-white/10'}
      bg-linear-to-b from-slate-900 to-slate-950`}
    >
      {/* HEADER */}
      <div className="p-3 flex justify-between items-center text-xs border-b border-white/5">
        <div className="flex items-center gap-2">
          <Input
            type="number"
            value={Number(segment.startTime.toFixed(2))}
            onChange={(e) => onStartChange(Number(e.target.value))}
            className="w-14 h-7 text-xs"
          />

          <span>→</span>

          <Input
            type="number"
            value={Number(segment.endTime.toFixed(2))}
            onChange={(e) => onEndChange(Number(e.target.value))}
            className="w-14 h-7 text-xs"
          />

          <span className="opacity-60">
            {(segment.endTime - segment.startTime).toFixed(1)}s
          </span>
        </div>

        <div className="flex gap-2">
          <span className="px-2 py-0.5 text-[10px] rounded border">
            {segment.character}
          </span>

          <span className="px-2 py-0.5 text-[10px] rounded border">
            {segment.source ?? 'manual'}
          </span>
        </div>
      </div>

      <div className="p-3 space-y-3">
        <Textarea
          value={segment.narration}
          rows={3}
          onChange={(e) => onNarrationChange(e.target.value)}
          className="border-0 bg-transparent focus-visible:ring-0 text-sm"
        />

        <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[10px] opacity-70">
          <span>{segment.duration.toFixed(1)}s</span>
          <span>{segment.source ?? 'manual'}</span>
        </div>
      </div>
    </div>
  );
}
