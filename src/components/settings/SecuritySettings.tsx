import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, Trash2 } from "lucide-react";

export function SecuritySettings() {
  function handleUpdatePassword() {
    // TODO: /api/security/change-password
    console.log("Update password clicked");
  }

  function handleDeleteAccount() {
    // TODO: open confirm modal
    console.log("Delete account clicked");
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-sm md:text-base flex items-center gap-2">
          <Shield className="w-4 h-4 text-accent" />
          Security
        </CardTitle>
        <CardDescription className="text-xs text-muted-foreground">
          Manage password and account‑level safety.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-1">
            <Label htmlFor="current-password">Current password</Label>
            <Input
              id="current-password"
              type="password"
              className="bg-card border-border text-xs md:text-sm"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="new-password">New password</Label>
            <Input
              id="new-password"
              type="password"
              className="bg-card border-border text-xs md:text-sm"
            />
          </div>
        </div>
        <Button
          type="button"
          onClick={handleUpdatePassword}
          className="rounded-full bg-accent hover:bg-accent/90 text-background text-xs px-5"
        >
          Update password
        </Button>

        <div className="mt-6 rounded-xl border border-red-800/60 bg-red-950/20 px-3 py-3">
          <div className="flex items-start gap-2">
            <Trash2 className="w-4 h-4 text-red-400 mt-0.5" />
            <div className="space-y-1">
              <p className="text-xs font-medium text-red-200">Dangerous zone</p>
              <p className="text-[11px] text-red-200/80">
                Deleting your account will remove all projects and outputs. This
                action cannot be undone.
              </p>
            </div>
          </div>
          <CardFooter className="mt-3 flex justify-end px-0">
            <Button
              type="button"
              variant="outline"
              onClick={handleDeleteAccount}
              className="rounded-full border-red-500/70 text-red-200 hover:bg-red-950/40 text-[11px]"
            >
              Delete account (soon)
            </Button>
          </CardFooter>
        </div>
      </CardContent>
    </Card>
  );
}
