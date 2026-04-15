import { useState } from 'react';
import { AvatarDialog } from './AvatarDialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import {
  AtSign,
  Calendar,
  Pencil,
  Globe,
  Github,
  Twitter,
  Instagram,
  Linkedin,
  Facebook,
  Youtube,
  User2,
} from 'lucide-react';

import { useUpdateAvatarMutation } from '@/services/userApi';

import { useRef } from 'react';
import type { UserProfile } from '@/services/userApi';

export function ProfileHero({ profile }: { profile: UserProfile }) {
  const fileInput = useRef<HTMLInputElement>(null);
  const [avatarDialogOpen, setAvatarDialogOpen] = useState(false);

  const [updateAvatar] = useUpdateAvatarMutation();

  async function changeAvatar(file: File) {
    const form = new FormData();
    form.append('avatar', file);
    await updateAvatar(form);
  }

  const links = profile.links || {};

  return (
    <div className="rounded-xl border bg-card p-6 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
      <div className="relative">
        <Avatar className="h-24 w-24">
          <AvatarImage src={profile.avatarUrl} />
          <AvatarFallback>
            <User2 size={42} />
          </AvatarFallback>
        </Avatar>

        <Button
          className="absolute -top-1 -right-1 bg-primary text-primary-foreground rounded-full p-1.5 shadow"
          onClick={() => setAvatarDialogOpen(true)}
        >
          <Pencil size={8} />
        </Button>

        <input
          ref={fileInput}
          type="file"
          hidden
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) changeAvatar(file);
          }}
        />
      </div>

      <div className="flex-1 text-center sm:text-left space-y-2">
        <h2 className="text-xl font-semibold">
          {profile.displayName || profile.username}
        </h2>

        <p className="text-sm text-muted-foreground">
          {profile.email}{' '}
          <span className="text-xs">
            {profile.emailVerified ? '(Verified)' : '(Not Verified)'}
          </span>
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          <Badge
            variant="secondary"
            className="flex items-center gap-1 text-xs"
          >
            <AtSign size={12} />
            {profile.username}
          </Badge>

          <Badge variant="outline" className="flex items-center gap-1 text-xs">
            <Calendar size={12} />
            Joined {new Date(profile.createdAt).toLocaleDateString()}
          </Badge>
        </div>

        <div className="flex flex-wrap gap-3 justify-center sm:justify-start pt-2">
          <a href={links.website} target="_blank" rel="noopener noreferrer">
            {links.website && <Globe size={18} />}
          </a>
          <a href={links.github} target="_blank" rel="noopener noreferrer">
            {links.github && <Github size={18} />}
          </a>
          <a href={links.twitter} target="_blank" rel="noopener noreferrer">
            {links.twitter && <Twitter size={18} />}
          </a>
          <a href={links.instagram} target="_blank" rel="noopener noreferrer">
            {links.instagram && <Instagram size={18} />}
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
            {links.linkedin && <Linkedin size={18} />}
          </a>
          <a href={links.facebook} target="_blank" rel="noopener noreferrer">
            {links.facebook && <Facebook size={18} />}
          </a>
          <a href={links.youtube} target="_blank" rel="noopener noreferrer">
            {links.youtube && <Youtube size={18} />}
          </a>
        </div>
      </div>
      <AvatarDialog
        open={avatarDialogOpen}
        setOpen={setAvatarDialogOpen}
        profile={profile}
      />
    </div>
  );
}
