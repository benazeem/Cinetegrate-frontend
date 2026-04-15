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
import { Input } from "@/components/ui/input";
import { Film } from "lucide-react";

type AspectRatio = "16:9" | "9:16" | "1:1";
type Language = "en" | "hi" | "es" | "fr";

export function WorkspaceSettings() {
  const [defaultDuration, setDefaultDuration] = useState(45);
  const [aspect, setAspect] = useState<AspectRatio>("16:9");
  const [language, setLanguage] = useState<Language>("en");
  const [watermark, setWatermark] = useState(true);
  const [autoTitle, setAutoTitle] = useState(true);

  function handleSave(e: FormEvent) {
    e.preventDefault();
    // TODO: /api/settings/workspace
    console.log("Saving workspace settings", {
      defaultDuration,
      aspect,
      language,
      watermark,
      autoTitle,
    });
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-sm md:text-base flex items-center gap-2">
          <Film className="w-4 h-4 text-accent" />
          Workspace & project defaults
        </CardTitle>
        <CardDescription className="text-xs text-muted-foreground">
          Configure how new projects start: duration, aspect ratio, language, and branding.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSave}>
          <div className="space-y-1">
            <Label htmlFor="default-duration">Default story duration (seconds)</Label>
            <Input
              id="default-duration"
              type="number"
              min={5}
              max={300}
              value={defaultDuration}
              onChange={(e) => setDefaultDuration(Number(e.target.value) || 0)}
              className="bg-card border-border text-xs md:text-sm"
            />
            <p className="text-[11px] text-muted-foreground">
              Used as a hint when generating scenes & pacing.
            </p>
          </div>

          <div className="space-y-1">
            <Label>Default aspect ratio</Label>
            <Select
              value={aspect}
              onValueChange={(value) => setAspect(value as AspectRatio)}
            >
              <SelectTrigger className="bg-card border-border text-xs md:text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="16:9">
                  <span className="text-xs">16:9 · YouTube / desktop</span>
                </SelectItem>
                <SelectItem value="9:16">
                  <span className="text-xs">9:16 · Reels / Shorts</span>
                </SelectItem>
                <SelectItem value="1:1">
                  <span className="text-xs">1:1 · Square</span>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1">
            <Label>Default story language</Label>
            <Select
              value={language}
              onValueChange={(value) => setLanguage(value as Language)}
            >
              <SelectTrigger className="bg-card border-border text-xs md:text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="en">
                  <span className="text-xs">English</span>
                </SelectItem>
                <SelectItem value="hi">
                  <span className="text-xs">Hindi</span>
                </SelectItem>
                <SelectItem value="es">
                  <span className="text-xs">Spanish</span>
                </SelectItem>
                <SelectItem value="fr">
                  <span className="text-xs">French</span>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1">
            <Label className="text-xs">Branding</Label>
            <div className="flex flex-col gap-3 rounded-xl border border-border bg-card px-3 py-3">
              <div className="flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs text-foreground">Add ImagineReels watermark</p>
                  <p className="text-[11px] text-muted-foreground">
                    Show a small logo in the corner of exported videos.
                  </p>
                </div>
                <Switch checked={watermark} onCheckedChange={setWatermark} />
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs text-foreground">Auto‑generate project titles</p>
                  <p className="text-[11px] text-muted-foreground">
                    Use AI to suggest a title when you create a new project.
                  </p>
                </div>
                <Switch checked={autoTitle} onCheckedChange={setAutoTitle} />
              </div>
            </div>
          </div>

          <div className="md:col-span-2 flex justify-end">
            <Button
              type="submit"
              className="rounded-full bg-accent hover:bg-accent/90 text-background text-xs px-5"
            >
              Save workspace defaults
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
