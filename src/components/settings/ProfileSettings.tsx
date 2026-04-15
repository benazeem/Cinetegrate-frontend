import { useState, type FormEvent } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { User } from "lucide-react";

interface ProfileSettingsProps {
  initialName?: string;
  initialEmail?: string;
}

export function ProfileSettings({
  initialName = "Azeem",
  initialEmail = "you@example.com",
}: ProfileSettingsProps) {
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);

  function handleSaveProfile(e: FormEvent) {
    e.preventDefault();
    // TODO: call /api/me
    console.log("Saving profile", { name, email });
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-sm md:text-base flex items-center gap-2">
          <User className="w-4 h-4 text-accent" />
          Profile
        </CardTitle>
        <CardDescription className="text-xs text-muted-foreground">
          This information will be used across your dashboard and in project ownership.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          className="grid gap-4 md:grid-cols-2"
          onSubmit={handleSaveProfile}
        >
          <div className="space-y-1">
            <Label htmlFor="name">Display name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-card border-border text-xs md:text-sm"
              placeholder="How you appear in the app"
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-card border-border text-xs md:text-sm"
            />
          </div>

          <div className="space-y-1 md:col-span-2">
            <Label>Avatar</Label>
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10 border border-border bg-card">
                <AvatarFallback className="text-xs bg-card">
                  {name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <Button
                type="button"
                variant="outline"
                className="rounded-full border-border bg-card text-xs"
              >
                Upload image
              </Button>
              <p className="text-[11px] text-muted-foreground">
                Square image, at least 256×256px.
              </p>
            </div>
          </div>

          <div className="md:col-span-2 flex justify-end">
            <Button
              type="submit"
              className="rounded-full bg-accent hover:bg-accent/90 text-background text-xs px-5"
            >
              Save profile
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
