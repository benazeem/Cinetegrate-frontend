import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  useUpdateAvatarMutation,
  useDeleteAvatarMutation,
} from '@/services/userApi';
import type { UserProfile } from '@/types/user.types';
import { useRef, useState, useMemo, useEffect } from 'react';
import { Upload, Trash2, ImagePlus, X } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { toast } from 'sonner';

export function AvatarDialog({
  open,
  setOpen,
  profile,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  profile: UserProfile;
}) {
  const [file, setFile] = useState<File | null>(null);

  const inputRef = useRef<HTMLInputElement | null>(null);

  const [updateAvatar, { isLoading: isUpdating }] = useUpdateAvatarMutation();
  const [deleteAvatar, { isLoading: isDeleting }] = useDeleteAvatarMutation();

  const preview = useMemo(() => {
    if (file) {
      return URL.createObjectURL(file);
    }
    return profile.avatarUrl || undefined;
  }, [file, profile.avatarUrl]);

  const initials =
    profile.displayName?.slice(0, 2).toUpperCase() ||
    profile.username.slice(0, 2).toUpperCase();

  async function uploadAvatar() {
    if (!file) return;

    const form = new FormData();
    form.append('avatar', file);

    try {
      await updateAvatar(form).unwrap();
      toast.success('Avatar updated successfully');
    } catch (error: any) {
      clearSelectedFile();
      toast.error(
        error.data?.message || 'Failed to update avatar. Please try again.'
      );
    } finally {
      setFile(null);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
      setOpen(false);
    }
  }

  async function removeAvatar() {
    try {
      await deleteAvatar().unwrap();
      setFile(null);

      toast.success('Avatar removed successfully');
    } catch (error: any) {
      toast.error(
        error.data?.message || 'Failed to remove avatar. Please try again.'
      );
    }
  }

  function clearSelectedFile() {
    setFile(null);

    if (inputRef.current) {
      inputRef.current.value = '';
    }
  }

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        setOpen(v);
        clearSelectedFile();
      }}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Update Avatar</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="flex justify-center">
            <div className="relative">
              <Avatar className="h-28 w-28 border shadow">
                <AvatarImage src={preview} />
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>

              {file && (
                <Button
                  className="absolute -top-2 -right-2 bg-destructive text-white rounded-full p-1"
                  onClick={clearSelectedFile}
                >
                  <X size={14} />
                </Button>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <Input
              ref={inputRef}
              type="file"
              accept="image/*"
              disabled={isDeleting}
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />

            <div className="flex flex-wrap gap-3">
              <Button
                variant="secondary"
                className="flex items-center gap-2"
                onClick={() => inputRef.current?.click()}
              >
                <ImagePlus size={16} />
                Choose Image
              </Button>

              <Button
                disabled={!file || isUpdating || isDeleting}
                onClick={uploadAvatar}
                className="flex items-center gap-2"
              >
                <Upload size={16} />
                Upload
              </Button>

              {profile.avatarUrl && (
                <Button
                  variant="destructive"
                  onClick={removeAvatar}
                  className="flex items-center gap-2"
                >
                  <Trash2 size={16} />
                  Remove
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
