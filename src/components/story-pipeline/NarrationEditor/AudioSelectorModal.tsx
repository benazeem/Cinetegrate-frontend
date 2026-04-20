import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'; 
import type { AudioAsset } from '@/types/audio.types';
type AudioSelectorModalProps = {
  open: boolean;
  onClose: () => void;
  assets: AudioAsset[];
  onSelect: (audioAssetId: string) => void | Promise<void>;
  activeAudioId?: string | null;
};

export function AudioSelectorModal({
  open,
  onClose,
  assets,
  onSelect,
  activeAudioId,
}: AudioSelectorModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Select Audio</DialogTitle>
          <DialogDescription>
            Choose the active audio track for this narration.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
          {assets.map((asset) => (
            <div
              key={asset.id}
              className="flex flex-col gap-3 border p-3 rounded-lg sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <div className="text-sm font-medium">
                  {asset.voiceId ?? 'Default voice'}
                </div>
                <div className="text-xs text-muted-foreground">
                  {asset.duration ? `${asset.duration}s` : 'Duration unknown'}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <audio src={asset.url} controls className="w-full sm:w-48" />

                <Button
                  onClick={() => onSelect(asset.id)}
                  variant={activeAudioId === asset.id ? 'default' : 'outline'}
                  size="sm"
                >
                  {activeAudioId === asset.id ? 'Active' : 'Use'}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
