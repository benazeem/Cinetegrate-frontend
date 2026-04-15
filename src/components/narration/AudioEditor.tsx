// src/components/narration/AudioEditor.tsx
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

import {
  useGetActiveAudioAssetQuery,
  useGenerateAudioAssetMutation,
  useRegenerateAudioAssetMutation,
  useSetActiveAudioAssetMutation,
  useGetAudioAssetsQuery,
} from '@/services/audioApi';

import { useGetNarrationByIdQuery } from '@/services/narrationApi';
import type { AudioAsset } from '@/services/audioApi';

interface Props {
  narrationId: string;
}

export function AudioEditor({ narrationId }: Props) {
  const { data: narration } = useGetNarrationByIdQuery(narrationId);
  const { data: activeAudioAsset } = useGetActiveAudioAssetQuery(narrationId);
  const { data: audioAssets } = useGetAudioAssetsQuery({ narrationId });

  const [voiceId, setVoiceId] = useState('');
  const [extraPrompt, setExtraPrompt] = useState('');

  const [generateAudio, { isLoading: generating }] =
    useGenerateAudioAssetMutation();

  const [regenerateAudio, { isLoading: regenerating }] =
    useRegenerateAudioAssetMutation();

  const [setActive, { isLoading: switching }] =
    useSetActiveAudioAssetMutation();

  /* ---------------- empty state ---------------- */

  if (!narration?.narrationSegments.length) {
    return (
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">
          No audio generated for this narration yet.
        </p>

        <Input
          placeholder="Voice ID (required)"
          value={voiceId}
          onChange={(e) => setVoiceId(e.target.value)}
        />

        <Button
          disabled={!voiceId || generating}
          onClick={() =>
            generateAudio({
              narrationId,
              data: { voiceId },
            })
          }
        >
          {generating ? 'Generating audio…' : 'Generate narration audio'}
        </Button>
      </div>
    );
  }

  /* ---------------- UI ---------------- */

  return (
    <div className="space-y-4">
      {/* Generate / Regenerate */}
      <Card>
        <CardHeader>
          <CardTitle>Audio generation</CardTitle>
        </CardHeader>

        <CardContent className="flex flex-col gap-3">
          <Input
            placeholder="Voice ID"
            value={voiceId}
            onChange={(e) => setVoiceId(e.target.value)}
          />

          <Input
            placeholder="Extra prompt (optional)"
            value={extraPrompt}
            onChange={(e) => setExtraPrompt(e.target.value)}
          />

          <div className="flex gap-2">
            <Button
              disabled={!voiceId || generating}
              onClick={() =>
                generateAudio({
                  narrationId,
                  data: { voiceId },
                })
              }
            >
              Generate new audio
            </Button>

            {activeAudioAsset && (
              <Button
                variant="outline"
                disabled={regenerating}
                onClick={() =>
                  regenerateAudio({
                    audioAssetId: activeAudioAsset.id,
                    data: {
                      voiceId: voiceId || undefined,
                      extraPrompt: extraPrompt || undefined,
                    },
                  })
                }
              >
                {regenerating ? 'Regenerating…' : 'Regenerate active audio'}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Audio list */}
      <Card>
        <CardHeader>
          <CardTitle>Available audio tracks</CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          {audioAssets?.items.map((asset: AudioAsset) => {
            const isActive = asset.id === activeAudioAsset?.id;

            return (  
              <div
                key={asset.id}
                className={[
                  'flex items-center justify-between rounded-lg border p-3',
                  isActive
                    ? 'border-sky-500 bg-sky-500/10'
                    : 'border-slate-800 bg-slate-900/60',
                ].join(' ')}
              >
                <div className="flex flex-col gap-1">
                  <span className="text-sm">{asset.type} audio</span>
                  <span className="text-xs text-slate-400">
                    {asset.duration ? `${asset.duration}s` : 'Duration unknown'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <audio src={asset.url} controls className="h-8" />

                  {!isActive && (
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={switching}
                      onClick={() =>
                        setActive({
                          narrationId,
                          data: { audioAssetId: asset.id },
                        })
                      }
                    >
                      Set active
                    </Button>
                  )}

                  {isActive && (
                    <span className="text-xs text-sky-300">Active</span>
                  )}
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
