import { useState } from 'react';

import { useUpdateProfileMutation } from '@/services/userApi';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

import {
  Globe,
  Twitter,
  Github,
  Instagram,
  Linkedin,
  Facebook,
  Youtube,
} from 'lucide-react';

import type { UserProfile } from '@/types/user.types';
import { toast } from 'sonner';

export function ProfileEditCard({ profile }: { profile: UserProfile }) {
  const [editing, setEditing] = useState(false);

  const [updateProfile] = useUpdateProfileMutation();

  const [form, setForm] = useState({
    displayName: profile.displayName || '',
    bio: profile.bio || '',
    website: profile.links?.website || '',
    twitter: profile.links?.twitter || '',
    github: profile.links?.github || '',
    instagram: profile.links?.instagram || '',
    linkedin: profile.links?.linkedin || '',
    facebook: profile.links?.facebook || '',
    youtube: profile.links?.youtube || '',
  });

  async function save() {
    if (!form.displayName.trim()) {
      toast.error('Display name cannot be empty');
      return;
    }

    const linksToSend = Object.fromEntries(
      Object.entries({
        website: form.website.trim() || undefined,
        twitter: form.twitter.trim() || undefined,
        github: form.github.trim() || undefined,
        instagram: form.instagram.trim() || undefined,
        linkedin: form.linkedin.trim() || undefined,
        facebook: form.facebook.trim() || undefined,
        youtube: form.youtube.trim() || undefined,
      }).filter(([, value]) => value !== undefined)
    );

    try {
      await updateProfile({
        displayName: form.displayName,
        bio: form.bio,
        links: linksToSend,
      }).unwrap();

      toast.success('Profile updated successfully');
      setEditing(false);
    } catch (err: any) {
      toast.error(
        err?.data?.message ||
          err?.data?.issues?.toString() ||
          err?.data?.error ||
          'Failed to update profile'
      );
    }
  }

  function cancel() {
    setEditing(false);
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Edit Profile</CardTitle>

        {!editing && (
          <Button size="sm" onClick={() => setEditing(true)}>
            Edit
          </Button>
        )}
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Display Name</Label>

          <Input
            disabled={!editing}
            value={form.displayName}
            onChange={(e) => setForm({ ...form, displayName: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label>Bio</Label>

          <Textarea
            rows={4}
            disabled={!editing}
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <InputField
            icon={<Globe size={16} />}
            label="Website"
            value={form.website}
            editing={editing}
            onChange={(v: string) => setForm({ ...form, website: v })}
          />

          <InputField
            icon={<Github size={16} />}
            label="GitHub"
            value={form.github}
            editing={editing}
            onChange={(v: string) => setForm({ ...form, github: v })}
          />

          <InputField
            icon={<Twitter size={16} />}
            label="Twitter"
            value={form.twitter}
            editing={editing}
            onChange={(v: string) => setForm({ ...form, twitter: v })}
          />

          <InputField
            icon={<Instagram size={16} />}
            label="Instagram"
            value={form.instagram}
            editing={editing}
            onChange={(v: string) => setForm({ ...form, instagram: v })}
          />

          <InputField
            icon={<Linkedin size={16} />}
            label="LinkedIn"
            value={form.linkedin}
            editing={editing}
            onChange={(v: string) => setForm({ ...form, linkedin: v })}
          />

          <InputField
            icon={<Facebook size={16} />}
            label="Facebook"
            value={form.facebook}
            editing={editing}
            onChange={(v: string) => setForm({ ...form, facebook: v })}
          />

          <InputField
            icon={<Youtube size={16} />}
            label="YouTube"
            value={form.youtube}
            editing={editing}
            onChange={(v: string) => setForm({ ...form, youtube: v })}
          />
        </div>

        {editing && (
          <div className="flex gap-3 pt-2">
            <Button onClick={save}>Save</Button>

            <Button variant="outline" onClick={cancel}>
              Cancel
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function InputField({
  icon,
  label,
  value,
  editing,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  editing: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-2">
      <Label className="flex items-center gap-2">
        {icon} {label}
      </Label>

      <Input
        disabled={!editing}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
