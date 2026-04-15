import { useState, type FormEvent } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Bell } from "lucide-react";

interface NotificationSettingsProps {
  initialProjectEmails?: boolean;
  initialProductEmails?: boolean;
}

export function NotificationSettings({
  initialProjectEmails = true,
  initialProductEmails = false,
}: NotificationSettingsProps) {
  const [emailUpdates, setEmailUpdates] = useState(initialProjectEmails);
  const [emailProduct, setEmailProduct] = useState(initialProductEmails);

  function handleSaveNotifications(e: FormEvent) {
    e.preventDefault();
    // TODO: call /api/notifications
    console.log("Saving notifications", { emailUpdates, emailProduct });
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-sm md:text-base flex items-center gap-2">
          <Bell className="w-4 h-4 text-accent" />
          Email notifications
        </CardTitle>
        <CardDescription className="text-xs text-muted-foreground">
          Choose which updates you want in your inbox.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSaveNotifications}>
          <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-3 py-3">
            <div className="space-y-0.5">
              <p className="text-xs text-foreground">Project activity</p>
              <p className="text-[11px] text-muted-foreground">
                Get an email when long renders finish or when a project fails.
              </p>
            </div>
            <Switch checked={emailUpdates} onCheckedChange={setEmailUpdates} />
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-3 py-3">
            <div className="space-y-0.5">
              <p className="text-xs text-foreground">Product tips & updates</p>
              <p className="text-[11px] text-muted-foreground">
                Occasional emails about new features and best practices.
              </p>
            </div>
            <Switch checked={emailProduct} onCheckedChange={setEmailProduct} />
          </div>

          <div className="flex justify-end">
            <Button
              type="submit"
              className="rounded-full bg-accent hover:bg-accent/90 text-background text-xs px-5"
            >
              Save notification settings
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
