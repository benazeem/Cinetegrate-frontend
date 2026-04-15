import { useGetProfileQuery } from '@/services/userApi';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';

import { ProfileHero } from '@/components/profile/ProfileHero';
import { ProfileEditCard } from '@/components/profile/ProfileEditCard';

export function Profile() {
  const { data: profile, isLoading, isError } = useGetProfileQuery();

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="animate-spin h-6 w-6" />
      </div>
    );
  }

  if (isError || !profile) {
    return (
      <div className="h-screen flex items-center justify-center">
        Failed to load profile
        {toast.error('Failed to load profile')}
      </div>
    );
  }

  console.log('Main Profile Page', profile);

  return (
    <div className="min-h-screen">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-8 space-y-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Profile</h1>
          <p className="text-sm text-muted-foreground">
            Manage your public profile and social links
          </p>
        </div>

        <ProfileHero profile={profile} />

        <ProfileEditCard profile={profile} />
      </main>
    </div>
  );
}
