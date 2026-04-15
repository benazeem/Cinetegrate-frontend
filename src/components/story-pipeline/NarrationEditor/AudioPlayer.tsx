import { useRef, useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';

type AudioPlayerProps = {
  audioUrl?: string;
  onGenerate: () => void;
  onRegenerate: () => void;
  onOpenSelector: () => void;
  currentTime: number;
  setCurrentTime: (time: number) => void;
  canGenerate?: boolean;
  canRegenerate?: boolean;
};

export function AudioPlayer({
  audioUrl,
  onGenerate,
  onRegenerate,
  onOpenSelector,
  currentTime,
  setCurrentTime,
  canGenerate = true,
  canRegenerate = true,
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const waveform = useMemo(
    () =>
      Array.from({ length: 80 }, (_, index) => {
        const classes = [
          'h-[20%]',
          'h-[32%]',
          'h-[45%]',
          'h-[58%]',
          'h-[72%]',
          'h-[84%]',
          'h-[66%]',
          'h-[40%]',
        ] as const;

        return classes[index % classes.length];
      }),
    []
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) {
      return;
    }

    const update = () => {
      setCurrentTime(audio.currentTime);
    };

    audio.addEventListener('timeupdate', update);

    return () => {
      audio.removeEventListener('timeupdate', update);
    };
  }, [setCurrentTime]);

  useEffect(() => {
    if (!audioRef.current) return;

    if (Math.abs(audioRef.current.currentTime - currentTime) > 0.25) {
      audioRef.current.currentTime = currentTime;
    }
  }, [currentTime, audioUrl]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  return (
    <div className="border rounded-xl p-4 space-y-3 bg-card">
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <Button size="sm" onClick={togglePlay} disabled={!audioUrl}>
            {isPlaying ? 'Pause' : 'Play'}
          </Button>

          {!audioUrl && (
            <Button size="sm" onClick={onGenerate} disabled={!canGenerate}>
              🎤 Generate Audio
            </Button>
          )}

          {audioUrl && (
            <Button size="sm" variant="outline" onClick={onRegenerate} disabled={!canRegenerate}>
              🔁 Regenerate
            </Button>
          )}
        </div>

        <Button size="sm" variant="ghost" onClick={onOpenSelector}>
          🎧 Select Audio
        </Button>
      </div>

      <div className="h-16 w-full bg-muted rounded overflow-hidden flex items-end gap-0.5">
        {waveform.map((heightClass, i) => (
          <div
            key={i}
            className={`w-0.5 bg-primary/60 ${heightClass} ${
              i / 80 < currentTime / 100 ? 'opacity-100' : 'opacity-30'
            }`}
          />
        ))}
      </div>

      <audio
        key={audioUrl || 'no-audio'}
        ref={audioRef}
        src={audioUrl || ''}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      />
    </div>
  );
}