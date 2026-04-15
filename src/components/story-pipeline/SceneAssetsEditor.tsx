import {
  useGetSceneAssetsQuery,
  useGetActiveSceneAssetQuery,
  useGenerateImageAssetMutation,
  useGenerateVideoAssetMutation,
  useSetActiveAssetMutation,
  useSoftDeleteAssetMutation,
} from '@/services/sceneAssetsApi';

import { SceneAssetCard } from '@/components/scenes/SceneAssetCard';
import AssetPreview from './AssetPreview';

interface Props {
  sceneId: string;
}

export function SceneAssetsEditor({ sceneId }: Props) {
  const { data: assets } = useGetSceneAssetsQuery({ sceneId });
  const { data: activeAsset } = useGetActiveSceneAssetQuery(sceneId);

  const [generateImage] = useGenerateImageAssetMutation();
  const [generateVideo] = useGenerateVideoAssetMutation();
  const [setActive] = useSetActiveAssetMutation();
  const [deleteAsset] = useSoftDeleteAssetMutation();

  if (!assets?.items?.length) {
    return (
      <div className="space-y-4">
        <header className="flex justify-between items-center">
          <h3 className="text-lg font-medium">Scene Assets</h3>
          <div className="flex gap-2">
            <button
              onClick={() => generateImage({ sceneId })}
              className="px-3 py-1 text-sm bg-cyan-600 rounded"
            >
              Generate Image
            </button>
            <button
              onClick={() => generateVideo({ sceneId })}
              className="px-3 py-1 text-sm border rounded"
            >
              Generate Video
            </button>
          </div>
        </header>

        <div className="text-sm text-muted-foreground">No assets yet.</div>
      </div>
    );
  }

  return (
    <section className="space-y-4">
      <header className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Scene Assets</h3>

        <div className="flex gap-2">
          <button
            onClick={() => generateImage({ sceneId })}
            className="px-3 py-1 text-sm bg-cyan-600 rounded"
          >
            Generate Image
          </button>
          <button
            onClick={() => generateVideo({ sceneId })}
            className="px-3 py-1 text-sm border rounded"
          >
            Generate Video
          </button>
        </div>
      </header>

      {/* Active asset */}
      {activeAsset && (
        <div className="border rounded-lg overflow-hidden">
          <div className="text-xs px-3 py-1 bg-black/40">Active Asset</div>

          <AssetPreview asset={activeAsset} />
        </div>
      )}

      {/* All assets */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {assets.items.map((asset) => (
          <SceneAssetCard
            key={asset.id}
            asset={asset}
            isActive={asset.id === activeAsset?.id}
            onSetActive={() => setActive({ sceneId, assetId: asset.id })}
            onDelete={() => deleteAsset(asset.id)}
          />
        ))}
      </div>
    </section>
  );
}
