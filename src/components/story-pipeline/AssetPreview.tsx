function AssetPreview({ asset }: { asset: any }) {
  if (asset.type === 'image') {
    return <img src={asset.url} className="w-full aspect-video object-cover" />;
  }

  if (asset.type === 'video') {
    return (
      <video
        src={asset.url}
        className="w-full aspect-video object-cover"
        muted
        controls={false}
      />
    );
  }

  return null;
}
export default AssetPreview;
