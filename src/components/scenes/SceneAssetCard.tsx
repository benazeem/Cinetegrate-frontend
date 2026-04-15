// SceneAssetCard lives in components/scenes/ — this file is its canonical location
import AssetPreview from '@/components/story-pipeline/AssetPreview';
import { Trash2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CardProps {
  asset: any;
  isActive: boolean;
  onSetActive(): void;
  onDelete(): void;
}

const ASSET_TYPE_CONFIG: Record<
  string,
  { label: string; color: string; icon: string }
> = {
  image: { label: 'Image', color: 'from-yellow-600 to-orange-600', icon: '🖼' },
  video: { label: 'Video', color: 'from-cyan-600 to-blue-600', icon: '🎬' },
  audio: { label: 'Audio', color: 'from-amber-600 to-red-600', icon: '🎵' },
  voiceover: {
    label: 'Voiceover',
    color: 'from-purple-600 to-pink-600',
    icon: '🎤',
  },
  caption: {
    label: 'Captions',
    color: 'from-green-600 to-emerald-600',
    icon: '📝',
  },
  music: { label: 'Music', color: 'from-indigo-600 to-purple-600', icon: '♪' },
};

const STATUS_CONFIG: Record<
  string,
  { icon: string; label: string; color: string }
> = {
  pending: { icon: '⏳', label: 'Pending', color: 'bg-slate-700' },
  generating: {
    icon: '⟳',
    label: 'Generating',
    color: 'bg-blue-900/50 animate-pulse',
  },
  ready: { icon: '✓', label: 'Ready', color: 'bg-green-900/50' },
  failed: { icon: '✕', label: 'Failed', color: 'bg-red-900/50' },
};

export function SceneAssetCard({
  asset,
  isActive,
  onSetActive,
  onDelete,
}: CardProps) {
  const assetType = asset.type?.toLowerCase() || 'image';
  const typeConfig = ASSET_TYPE_CONFIG[assetType] || ASSET_TYPE_CONFIG.image;
  const status = asset.status || 'ready';
  const statusConfig = STATUS_CONFIG[status] || STATUS_CONFIG.ready;

  return (
    <div
      className={`group relative rounded-xl overflow-hidden border-2 transition-all
        ${isActive ? 'border-cyan-500 shadow-lg shadow-cyan-500/20' : 'border-slate-700 hover:border-slate-600'}
        bg-slate-800`}
    >
      <div className="relative aspect-video bg-slate-700 overflow-hidden flex items-center justify-center">
        <AssetPreview asset={asset} />

        {status !== 'ready' && (
          <div
            className={`absolute inset-0 ${statusConfig.color} flex items-center justify-center backdrop-blur-sm`}
          >
            <div className="text-center">
              <div className="text-3xl mb-1">{statusConfig.icon}</div>
              <p className="text-xs text-white font-medium">
                {statusConfig.label}
              </p>
            </div>
          </div>
        )}
        {isActive && (
          <div className="absolute top-2 right-2 flex items-center gap-1 bg-cyan-600 rounded-full px-2 py-1 text-xs font-medium text-white">
            <CheckCircle2 size={12} />
            Active
          </div>
        )}
      </div>

      <div className="bg-slate-700/50 border-t border-slate-700 p-3 space-y-2">
        <div
          className={`inline-flex items-center gap-1 rounded-full bg-linear-to-r ${typeConfig.color} px-3 py-1 text-xs font-medium text-white`}
        >
          <span>{typeConfig.icon}</span>
          <span>{typeConfig.label}</span>
        </div>

        <div className="text-xs text-slate-400">
          <p>
            Source:{' '}
            <span className="text-slate-300 capitalize">
              {asset.source || 'uploaded'}
            </span>
          </p>
          {asset.duration && (
            <p>
              Duration:{' '}
              <span className="text-slate-300">{asset.duration}s</span>
            </p>
          )}
        </div>

        <div className="flex gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
          {!isActive && (
            <Button
              onClick={onSetActive}
              className="flex-1 text-xs px-2 py-1.5 rounded bg-cyan-600 hover:bg-cyan-700 text-white font-medium transition-colors"
            >
              Set Active
            </Button>
          )}

          <Button
            onClick={onDelete}
            className="flex-1 text-xs px-2 py-1.5 rounded bg-red-900/50 hover:bg-red-900 text-red-300 hover:text-red-200 font-medium transition-colors flex items-center justify-center gap-1"
          >
            <Trash2 size={12} />
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}
