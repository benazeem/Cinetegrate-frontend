import { Link } from 'react-router';
import {
  ArrowLeft,
  Archive,
  Clock,
  Edit2,
  Eye,
  EyeOff,
  MoreVertical,
  Calendar,
  Trash2,
} from 'lucide-react';

import type { Project } from '@/services/projectsApi';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const statusColors: Record<string, string> = {
  active: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  draft: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  archive: 'bg-muted text-muted-foreground border-border',
  delete: 'bg-destructive/20 text-destructive border-destructive/30',
};

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

interface SingleProjectHeaderProps {
  projectId: string;
  project: Project;
  onBack: () => void;
  onDelete: () => void;
  onToggleVisibility: () => void;
  onStatusChange: (status: 'active' | 'draft' | 'archive') => void;
  actionsDisabled?: boolean;
}

export function SingleProjectHeader({
  projectId,
  project,
  onBack,
  onDelete,
  onToggleVisibility,
  onStatusChange,
  actionsDisabled = false,
}: SingleProjectHeaderProps) {
  return (
    <div className="flex items-start justify-between mb-6 gap-4">
      <div className="flex items-start gap-4">
        <Button variant="ghost" size="icon" onClick={onBack} className="mt-1">
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div>
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <h1 className="text-3xl font-bold text-foreground">{project.title}</h1>
            <span
              className={`px-3 py-1 text-xs font-medium rounded-full border ${
                statusColors[project.status] || statusColors.draft
              }`}
            >
              {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
            </span>
            <button
              onClick={onToggleVisibility}
              disabled={actionsDisabled}
              className="flex items-center gap-1 px-2 py-1 text-xs text-muted-foreground bg-card rounded-full border border-border hover:border-border/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {project.visibility === 'public' ? (
                <Eye className="w-3 h-3" />
              ) : (
                <EyeOff className="w-3 h-3" />
              )}
              {project.visibility}
            </button>
          </div>
          <p className="text-muted-foreground max-w-2xl">
            {project.description || 'No description provided.'}
          </p>
          <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground/60 flex-wrap">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              Created {formatDate(project.createdAt)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              Updated {formatDate(project.updatedAt)}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">  
        <Button variant="outline" size="sm" asChild>
          <Link to={`/app/projects/${projectId}/edit`}>
            <Edit2 className="w-4 h-4 mr-2" />
            Edit
          </Link>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              disabled={actionsDisabled}
              onClick={() => onStatusChange('active')}
            >
              Set as Active
            </DropdownMenuItem>
            <DropdownMenuItem
              disabled={actionsDisabled}
              onClick={() => onStatusChange('draft')}
            >
              Set as Draft
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              disabled={actionsDisabled}
              onClick={() => onStatusChange('archive')}
            >
              <Archive className="w-4 h-4 mr-2" />
              Archive
            </DropdownMenuItem>
            <DropdownMenuItem
              disabled={actionsDisabled}
              onClick={onDelete}
              className="text-red-400 focus:text-red-400"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
