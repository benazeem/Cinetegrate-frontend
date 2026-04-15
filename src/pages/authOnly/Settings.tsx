import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { WorkspaceSettings } from "@/components/settings/WorkspaceSettings";
import { AppearanceSettings } from "@/components/settings/AppearanceSettings";
import { NotificationSettings } from "@/components/settings/NotificationSettings";
import { SecuritySettings } from "@/components/settings/SecuritySettings";
import { BillingSettings } from "@/components/settings/BillingSettings";

export function Settings() {
  // TODO: replace with real user data
  const name = "Azeem";
  const email = "you@example.com";

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <main className="pt-16 pb-10">
        {/* Hero */}
        <section className="border-b border-slate-800 bg-linear-to-b from-sky-500/18 via-slate-950 to-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-4">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.25em] text-sky-300/80">
                  Settings
                </p>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">
                  Control how ImagineReels behaves.
                </h1>
                <p className="text-sm md:text-base text-slate-300 max-w-xl">
                  Configure workspace defaults, appearance, notifications,
                  security, and billing for your account.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 border border-slate-600 bg-slate-900">
                  <AvatarFallback className="text-xs bg-slate-800">
                    {name.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="text-xs text-slate-300">
                  <p className="font-medium text-slate-100">{name}</p>
                  <p className="text-slate-400">{email}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Tabs + content */}
        <section className="bg-slate-950">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10">
            <Tabs defaultValue="workspace" className="w-full space-y-6">
              <TabsList className="bg-slate-900/70 border border-slate-800 mb-4 flex flex-wrap">
                <TabsTrigger value="workspace" className="text-xs">
                  Workspace
                </TabsTrigger>
                <TabsTrigger value="appearance" className="text-xs">
                  Appearance & playback
                </TabsTrigger>
                <TabsTrigger value="notifications" className="text-xs">
                  Notifications
                </TabsTrigger>
                <TabsTrigger value="billing" className="text-xs">
                  Billing & usage
                </TabsTrigger>
                <TabsTrigger value="security" className="text-xs">
                  Security
                </TabsTrigger>
              </TabsList>

              <TabsContent value="workspace">
                <WorkspaceSettings />
              </TabsContent>

              <TabsContent value="appearance">
                <AppearanceSettings />
              </TabsContent>

              <TabsContent value="notifications">
                <NotificationSettings />
              </TabsContent>

              <TabsContent value="security">
                <SecuritySettings />
              </TabsContent>

              <TabsContent value="billing">
                <BillingSettings />
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
    </div>
  );
}
