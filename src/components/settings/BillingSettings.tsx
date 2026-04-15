import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CreditCard, Zap } from "lucide-react";

export function BillingSettings() {
  // TODO: replace with real plan/usage from backend
  const planName = "Starter";
  const videosThisMonth = 12;
  const videoLimit = 50;
  const usagePercent = Math.min(100, (videosThisMonth / videoLimit) * 100);

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-sm md:text-base flex items-center gap-2">
          <CreditCard className="w-4 h-4 text-accent" />
          Billing & usage
        </CardTitle>
        <CardDescription className="text-xs text-muted-foreground">
          View your current plan, usage, and manage billing.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-xs md:text-sm">
        <div className="flex flex-col gap-1">
          <p className="text-muted-foreground">Current plan</p>
          <p className="font-medium text-foreground">{planName} plan</p>
          <p className="text-[11px] text-muted-foreground">
            Ideal for solo creators and small experiments.
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="text-muted-foreground">
              This month&apos;s renders
            </span>
            <span className="text-muted-foreground/80">
              {videosThisMonth}/{videoLimit} videos
            </span>
          </div>
          <Progress value={usagePercent} className="h-1.5 bg-muted/40" />
        </div>

        <div className="flex flex-col gap-2">
          <Button
            type="button"
            className="rounded-full bg-accent hover:bg-accent/90 text-background text-xs px-4 flex items-center justify-center gap-2"
          >
            <Zap className="w-3 h-3" />
            Upgrade plan (soon)
          </Button>

          <Button
            type="button"
            variant="outline"
            className="rounded-full border-border bg-card text-foreground text-[11px] px-4"
          >
            Manage billing portal
          </Button>

          <p className="text-[11px] text-muted-foreground">
            Billing is handled securely by your payment provider. We never store full card details.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

