import type { Story } from '@/types/story.types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Sparkles,
  HelpCircle,
  Upload,
  ClipboardCopy,
} from 'lucide-react';
import React, { useRef, useState } from 'react';
import { Label } from '../ui/label';

interface ScenesHeaderProps {
  story: Story;
  sceneStats: {
    total: number;
    ready: number;
    generating: number;
    failed: number;
  };
  numScenes: number;
  setNumScenes: (value: number) => void;
  handleGenerateScenes: () => void;
  generatingScenes: boolean;
  handleUploadJSON: (e: React.ChangeEvent<HTMLInputElement>) => void;
  totalDuration: number;
}

const ScenesHeader: React.FC<ScenesHeaderProps> = ({
  story,
  sceneStats,
  numScenes,
  setNumScenes,
  handleGenerateScenes,
  generatingScenes,
  handleUploadJSON,
  totalDuration,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [showExampleJSON, setShowExampleJSON] = useState(false);
  const readyPercentage =
    sceneStats.total > 0
      ? Math.round((sceneStats.ready / sceneStats.total) * 100)
      : 0;

  const exampleJSON = {
    scenes: [
      {
        title: 'Opening Hook',
        description: 'Grab attention with a compelling question or statement',
        imagePrompt:
          'cinematic wide shot, vibrant colors, professional lighting',
        videoPrompt: 'slow zoom in, dramatic reveal',
        duration: 3,
        narrativeRole: 'intro',
        order: 1000,
      },
    ],
  };

  return (
    <>
      <header className="z-100 border-b border-slate-800 backdrop-blur-sm px-6 py-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold ">
                {story?.title || 'Video Workflow'}{' '}
              </h1>
            </div>
            <div className="flex gap-2">
              <div className="px-3 py-1 rounded-full text-xs ">
                Ready: {readyPercentage}%
              </div>

              {sceneStats.generating > 0 && (
                <div className="px-3 py-1 rounded-full text-xs bg-blue-900/50 text-blue-300 animate-pulse">
                  Generating: {sceneStats.generating}
                </div>
              )}

              {sceneStats.failed > 0 && (
                <div className="px-3 py-1 rounded-full text-xs bg-red-900/50 text-red-300">
                  Failed: {sceneStats.failed}
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2">
                <Label className="text-sm " htmlFor="num-scenes-input">
                  Scenes:
                </Label>
                <Input
                  id="num-scenes-input"
                  type="number"
                  min="1"
                  max="20"
                  value={numScenes}
                  onChange={(e) => setNumScenes(Number(e.target.value))}
                  className="w-16 px-2 py-2  border border-border rounded-lg text-sm focus:outline-none focus:border-cyan-500"
                />
                <Button
                  onClick={handleGenerateScenes}
                  disabled={generatingScenes}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg  disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm transition-colors"
                >
                  <Sparkles
                    size={16}
                    className={generatingScenes ? 'animate-spin' : ''}
                  />
                </Button>
              </div>
              <p className="text-sm mt-1">{totalDuration}s total duration</p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                onMouseEnter={() => setShowExampleJSON(true)}
                onMouseLeave={() => setShowExampleJSON(false)}
                variant="outline"
                title="Show JSON example"
              >
                <HelpCircle size={18} />
              </Button>

              <Button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-3 py-2 rounded-lg   text-sm font-medium transition-colors"
              >
                <Upload size={16} />
                Upload
              </Button>

              <Input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleUploadJSON}
                className="hidden"
              />

            </div>
          </div>
        </div>
        {showExampleJSON && (
          <div
            onMouseEnter={() => setShowExampleJSON(true)}
            onMouseLeave={() => setShowExampleJSON(false)}
            className="absolute top-24 right-6 w-96 bg-background border border-border rounded-lg shadow-2xl p-4 z-100"
          >
            <div className="flex justify-between items-center">
              <h4 className="text-sm font-semibold mb-2 ">
                Example JSON Structure
              </h4>

              <Button
                variant="outline"
                size="xs"
                className="mb-2"
                onClick={() =>
                  navigator.clipboard.writeText(
                    JSON.stringify(exampleJSON, null, 2)
                  )
                }
              >
                <ClipboardCopy />
              </Button>
            </div>

            <pre className="text-xs  rounded p-3 overflow-x-auto">
              {JSON.stringify(exampleJSON, null, 2)}
            </pre>

            <p className="text-xs  mt-2">
              Upload or download scenes in this format. Each scene needs title,
              description, and prompts.
            </p>
          </div>
        )}
      </header>
    </>
  );
};

export default ScenesHeader;
