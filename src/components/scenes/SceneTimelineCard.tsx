import { SceneStatusBadge } from './SceneStatusBadge';
import type { SanitizedScene } from '@/types/scene';
import {
  Clock3,
  GripVertical,
  Image,
  ImageOff,
  MoreVertical,
  Play,
  Upload,
  UserRound,
} from 'lucide-react';
import { Button } from '../ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../ui/card';
import {
  useGenerateImageAssetMutation,
  useUploadImageAssetMutation,
  useUploadVideoAssetMutation,
} from '@/services/sceneAssetsApi';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { useState } from 'react';

interface SceneTimelineCardProps {
  scene: SanitizedScene;
  isSelected: boolean;
  onSelect: () => void;
  order: number;
  index: number;
}

function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

    if (diffHours === 0) {
      const diffMins = Math.floor(diffMs / (1000 * 60));
      return diffMins <= 1 ? 'Just now' : `${diffMins}m ago`;
    }

    return `${diffHours}h ago`;
  }

  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)}mo ago`;

  return `${Math.floor(diffDays / 365)}y ago`;
}

const narrativeRoleClasses: Record<SanitizedScene['narrativeRole'], string> = {
  intro: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  transition: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  climax: 'bg-red-500/20 text-red-300 border-red-500/30',
  outro: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  standard: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
};

export function SceneTimelineCard({
  scene,
  isSelected,
  onSelect,
  order,
  index,
}: SceneTimelineCardProps) {
  const [uploadImage, { isLoading: isUploadingImage }] =
    useUploadImageAssetMutation();
  const [uploadVideo, { isLoading: isUploadingVideo }] =
    useUploadVideoAssetMutation();

  const [assetType, setAssetType] = useState<'image' | 'video'>('image');

  const sceneTitle = scene.title || `Scene ${order}`;

  const [generateImage, { isLoading: isGeneratingImage }] =
    useGenerateImageAssetMutation();

  const handleGenerateImage = async () => {
    const toastId = toast.loading('Waiting for image generation...');

    try {
      toast.loading('Generating image...', {
        id: toastId,
      });
      await generateImage({ sceneId: scene.id }).unwrap();

      toast.success('Image generated successfully!', {
        id: toastId,
      });
    } catch (error) {
      const message =
        typeof error === 'object' && error && 'message' in error
          ? (error as any).message
          : 'Failed to generate image.';

      toast.error(message, {
        id: toastId,
      });
    }
  };

  const uploadImageAsset = async (file: File) => {
    const toastId = toast.loading('Uploading image...');
    try {
      const formData = new FormData();
      formData.append('sceneImage', file);

      console.log(
        'FormData entries:',
        Array.from(formData.entries()),
        'Scene ID:',
        scene.id
      );
      await uploadImage({
        sceneId: scene.id,
        file: formData,
      }).unwrap();
      toast.success('Image uploaded successfully!', {
        id: toastId,
      });
    } catch (error) {
      const message =
        typeof error === 'object' && error && 'message' in error
          ? (error as any).data.message
          : 'Failed to upload image.';
      toast.error(message, {
        id: toastId,
      });
    }
  };

  const uploadVideoAsset = async (file: File) => {
    const toastId = toast.loading('Uploading videos...');
    try {
      const formData = new FormData();
      formData.append('sceneVideo', file);
      await uploadVideo({
        sceneId: scene.id,
        file: formData,
      }).unwrap();
      toast.success('Video uploaded successfully!', {
        id: toastId,
      });
    } catch (error) {
      const message =
        typeof error === 'object' && error && 'message' in error
          ? (error as { message: string }).message
          : 'Failed to upload video.';
      toast.error(message, {
        id: toastId,
      });
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log(
      'File input changed:',
      event.target.files,
      'Asset type:',
      assetType
    );
    const file = event.target.files?.[0];
    if (!file) return;
    if (assetType === 'image') {
      uploadImageAsset(file);
    }
    if (assetType === 'video') {
      uploadVideoAsset(file);
    }
  };

  const IMAGE_MODEL_OPTIONS = ['Model A', 'Model B', 'Model C'];
  const VIDEO_MODEL_OPTIONS = ['Model X', 'Model Y', 'Model Z'];
  const CUSTOM_ASSET_OPTIONS = ['Image', 'Video'];

  return (
    <Card
      className={` relative overflow-hidden border backdrop-blur-sm transition-all duration-300
        min-w-xs
        ${
          isSelected
            ? 'border-cyan-500 ring-2 ring-cyan-500/30'
            : 'border-slate-700/70  hover:border-slate-500/80'
        }`}
    >
      <GripVertical
        size={16}
        className="absolute left-3 top-3 z-20  transition-colors group-hover:text-slate-300 cursor-grab active:cursor-grabbing"
      />

      <Button
        className="absolute right-3 top-3 z-20 h-7 w-7 rounded-full border-2 border-slate-400/50 opacity-0 transition-all duration-200 hover:border-cyan-400 group-hover:opacity-100"
        size="icon"
        variant="ghost"
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <MoreVertical className="h-4 w-4" />
      </Button>

      <div className="relative aspect-video w-full overflow-hidden">
        <div className="flex w-full h-full items-center justify-center ">
          <div className="flex flex-col gap-1 absolute right-1 top-1 z-100">
            <SceneMetaStat
              icon={Clock3}
              value={scene.duration ? `${scene.duration}s` : 'No duration'}
              label="Duration"
            />
            <SceneMetaStat
              icon={UserRound}
              value={scene.authorType}
              label="Author Type"
            />
            <SceneStatusBadge status={scene.activeAsset?.status || 'not-generated'} />
          </div>
          {scene.activeAsset ? (
            scene.activeAsset.type === 'video' ? (
              <video
                src={scene.activeAsset.thumbnailUrl || scene.activeAsset.url}
                playsInline
                muted
                loop
                autoPlay
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <img
                src={scene.activeAsset.thumbnailUrl || scene.activeAsset.url}
                alt={sceneTitle}
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )
          ) : (
            <div className="flex flex-col items-center gap-2">
              <ImageOff className="h-6 w-6" />
              <span className="text-xs uppercase tracking-[0.2em]">
                No Preview
              </span>
            </div>
          )}
        </div>

        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/25 to-transparent" />

        <div className="absolute bottom-2 left-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <span className="rounded-full border border-cyan-500/40 bg-cyan-500/20 px-2.5 py-1 text-xs font-medium text-cyan-200">
              Scene {index + 1}
            </span>
            <span
              className={`rounded-full border px-2.5 py-1 text-xs font-medium ${narrativeRoleClasses[scene.narrativeRole]}`}
            >
              {scene.narrativeRole}
            </span>
          </div>
        </div>
      </div>

      <CardHeader className="border-b border-slate-700/50 ">
        <CardTitle className="line-clamp-1 text-lg font-semibold transition-colors group-hover:text-cyan-300">
          {sceneTitle}
        </CardTitle>
        <CardDescription className="line-clamp-2 text-sm ">
          {scene.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="pb-3 flex flex-col gap-2">
        <div className="flex w-full gap-2">
          <div className="flex justify-between w-1/2 items-center border rounded-md border-slate-700/50">
            <Select disabled={true}>
              <SelectTrigger
                className="max-w-26 border-none focus:ring-0 focus:ring-offset-0"
                title="Model Selection Coming Soon"
              >
                <SelectValue placeholder="SDXL" />
              </SelectTrigger>
              <SelectContent>
                {IMAGE_MODEL_OPTIONS.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleGenerateImage}
              disabled={isGeneratingImage}
            >
              <Image className=" text-amber-400" />
            </Button>
          </div>
          <div className="flex justify-between w-1/2 gap-2 items-center border rounded-md border-slate-700/50">
            <Select disabled={true}>
              <SelectTrigger
                className="max-w-26 border-none focus:ring-0 focus:ring-offset-0"
                title="Model Selection Coming Soon"
              >
                <SelectValue placeholder="Video Model" />
              </SelectTrigger>
              <SelectContent>
                {VIDEO_MODEL_OPTIONS.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex gap-2 items-center">
              <Button
                variant="ghost"
                className="w-full"
                size="sm"
                disabled={true}
                title="Coming Soon"
              >
                <Play className="h-4 w-4  text-amber-400" />
              </Button>
            </div>
          </div>
        </div>
        <div className="flex w-full gap-2">
          <div className="flex  items-center justify-between w-1/2 border rounded-md border-slate-700/50">
            <Select
              value={assetType.charAt(0).toUpperCase() + assetType.slice(1)}
              onValueChange={(value) => {
                setAssetType(value.toLowerCase() as 'image' | 'video');
              }}
            >
              <SelectTrigger className="max-w-26 border-none focus:ring-0 focus:ring-offset-0">
                <SelectValue placeholder="Custom Asset" />
              </SelectTrigger>
              <SelectContent>
                {CUSTOM_ASSET_OPTIONS.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Label htmlFor={`file-upload-${scene.id}`} className="sr-only">
              Upload Asset
            </Label>
            <Input
              key={assetType}
              type="file"
              accept={assetType === 'image' ? 'image/*' : 'video/*'}
              onChange={handleFileUpload}
              id={`file-upload-${scene.id}`}
              className="hidden"
              disabled={isUploadingImage || isUploadingVideo}
            />
            <Label
              htmlFor={`file-upload-${scene.id}`}
              className="max-w-26 flex items-center gap-1 cursor-pointer px-2 py-1 rounded-md border border-transparent hover:bg-slate-800 transition-colors "
              tabIndex={0}
              style={{ userSelect: 'none' }}
            >
              <Upload className="text-amber-400" />
            </Label>
          </div>
          <Button onClick={onSelect} className="w-1/2 p-2">
            Editor
          </Button>
        </div>
      </CardContent>

      <CardFooter className="border-t border-slate-700/50 py-0 px-4">
        <div className="flex w-full items-center justify-between  text-xs">
          <span>Created {formatRelativeTime(scene.createdAt)}</span>
          <span>Updated {formatRelativeTime(scene.updatedAt)}</span>
        </div>
      </CardFooter>
    </Card>
  );
}

function SceneMetaStat({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ElementType;
  value: string;
  label: string;
}) {
  return (
    <div
      className="flex items-center gap-1  p-1 bg-gray-900/50 text-gray-200 border border-slate-600/20  rounded-lg  text-center transition-colors "
      title={label}
    >
      <Icon className="h-3.5 w-3.5 text-slate-300s" />
      <span className="line-clamp-1 text-[11px] font-medium capitalize ">
        {value}
      </span>
    </div>
  );
}
