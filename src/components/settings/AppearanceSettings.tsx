import { useState, type FormEvent } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Monitor, Moon, SunMedium, Film, Building2, Zap } from "lucide-react";
import { useTheme, type Theme } from "@/hooks/useTheme";

type Density = "cozy" | "compact";

interface AppearanceSettingsProps {
  initialDensity?: Density;
  initialAutoPlay?: boolean;
  initialLoopPreview?: boolean;
}

export function AppearanceSettings({
  initialDensity = "cozy",
  initialAutoPlay = true,
  initialLoopPreview = true,
}: AppearanceSettingsProps) {
  const { theme, setTheme } = useTheme();
  const [density, setDensity] = useState<Density>(initialDensity);
  const [autoPlay, setAutoPlay] = useState(initialAutoPlay);
  const [loopPreview, setLoopPreview] = useState(initialLoopPreview);

  function handleSavePreferences(e: FormEvent) {
    e.preventDefault();
    // TODO: call /api/settings
    console.log("Saving preferences", { theme, density, autoPlay, loopPreview });
  }

  return (
    <Card className="border-slate-800 bg-slate-900/80">
      <CardHeader>
        <CardTitle className="text-sm md:text-base flex items-center gap-2">
          <Monitor className="w-4 h-4 text-sky-300" />
          Theme & layout
        </CardTitle>
        <CardDescription className="text-xs text-slate-400">
          Control how ImagineReels looks and feels across dashboard and editors.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          className="grid gap-4 md:grid-cols-2"
          onSubmit={handleSavePreferences}
        >
          <div className="space-y-1">
            <Label>Theme</Label>
            <Select
              value={theme}
              onValueChange={(value) => setTheme(value as Theme)}
            >
              <SelectTrigger className="bg-slate-950/80 border-slate-700 text-xs md:text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-900 border-slate-700">
                <SelectItem value="light">
                  <span className="flex items-center gap-2 text-xs">
                    <SunMedium className="w-3 h-3" />
                    Light
                  </span>
                </SelectItem>
                <SelectItem value="dark">
                  <span className="flex items-center gap-2 text-xs">
                    <Moon className="w-3 h-3" />
                    Dark
                  </span>
                </SelectItem>
                <SelectItem value="cinematic">
                  <span className="flex items-center gap-2 text-xs">
                    <Film className="w-3 h-3" />
                    Cinematic
                  </span>
                </SelectItem>
                <SelectItem value="studio">
                  <span className="flex items-center gap-2 text-xs">
                    <Building2 className="w-3 h-3" />
                    Studio
                  </span>
                </SelectItem>
                <SelectItem value="cyberpunk">
                  <span className="flex items-center gap-2 text-xs">
                    <Zap className="w-3 h-3" />
                    Cyberpunk
                  </span>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1">
            <Label>Layout density</Label>
            <Select
              value={density}
              onValueChange={(value) => setDensity(value as Density)}
            >
              <SelectTrigger className="bg-card border-border text-xs md:text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="cozy">
                  <span className="text-xs">Cozy (default)</span>
                </SelectItem>
                <SelectItem value="compact">
                  <span className="text-xs">Compact (more data)</span>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1 md:col-span-2">
            <Label className="text-xs">Playback & preview defaults</Label>
            <div className="flex flex-col gap-3 rounded-xl border border-border bg-card px-3 py-3">
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs text-foreground">Auto‑play showcase audio</p>
                  <p className="text-[11px] text-muted-foreground">
                    Auto‑play narrator voices in the demo gallery below.
                  </p>
                </div>
                <Switch checked={autoPlay} onCheckedChange={setAutoPlay} />
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs text-foreground">Loop gallery previews</p>
                  <p className="text-[11px] text-muted-foreground">
                    Loop short clips / GIFs in future preview modes.
                  </p>
                </div>
                <Switch checked={loopPreview} onCheckedChange={setLoopPreview} />
              </div>
            </div>
          </div>

          <div className="md:col-span-2 flex justify-end">
            <Button
              type="submit"
              className="rounded-full bg-accent hover:bg-accent/90 text-background text-xs px-5"
            >
              Save preferences
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
