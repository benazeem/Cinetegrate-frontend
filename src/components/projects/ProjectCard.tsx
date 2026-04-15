import {
  Check,
  Eye,
  EyeOff,
  Clock,
  Film,
  BookOpen,
  Image,
  Music,
  Video,
} from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { Tilt } from '@/components/ui/tilt';
import { useNavigate } from 'react-router';
import { Button } from '../ui/button';
import type { GenerationCounts } from '@/services/projectsApi';
import { EMPTY_GENERATION_COUNTS } from '@/constants/project';

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  thumbnail?: string;
  status: string;
  visibility: string;
  createdAt: string;
  updatedAt: string;
  generationCounts?: GenerationCounts;
  selectMany: string[];
  setSelectMany: React.Dispatch<React.SetStateAction<string[]>>;
  selectAll: boolean;
  setSelectAll: React.Dispatch<React.SetStateAction<boolean>>;
  total?: number;
}

// Status badge colors
const statusColors: Record<string, string> = {
  active: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  draft: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  archive: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
  delete: 'bg-red-500/20 text-red-400 border-red-500/30',
};

// Format relative time
function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    if (diffHours === 0) {
      const diffMins = Math.floor(diffMs / (1000 * 60));
      return diffMins <= 1 ? 'Just now' : `${diffMins}m ago`;
    }
    return `${diffHours}h ago`;
  }
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)}mo ago`;
  return `${Math.floor(diffDays / 365)}y ago`;
}

export function ProjectCard({
  id,
  title,
  description,
  thumbnail,
  status,
  visibility,
  createdAt,
  updatedAt,
  generationCounts,
  selectMany,
  setSelectMany,
  selectAll,
  setSelectAll,
  total,
}: ProjectCardProps) {
  const navigate = useNavigate();

  function handleOpenProject() {
    navigate(`/app/projects/${id}`);
  }

  const handleSelectProject = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    if (selectMany && setSelectMany) {
      if (selectMany.includes(id)) {
        setSelectMany(selectMany.filter((projectId) => projectId !== id));
        if (setSelectAll) {
          setSelectAll(false);
        }
      } else {
        setSelectMany([...selectMany, id]);
        if (total && selectMany.length + 1 === total) {
          setSelectAll(true);
        }
      }
    }
  };

  const selected = selectMany?.includes(id) || selectAll;

  // Default thumbnail
  const displayThumbnail =
    thumbnail ||
    'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=225&fit=crop';

  // Stats from generation counts
  const stats = generationCounts || EMPTY_GENERATION_COUNTS;

  return (
    <Tilt
      rotationFactor={6}
      springOptions={{ damping: 20, stiffness: 200 }}
      className="cursor-pointer group"
    >
      <Card
        className={`relative backdrop-blur-sm   transition-all duration-300 overflow-hidden ${
          selected ? 'border-sky-500 ring-2 ring-sky-500/30' : ''
        }`}
        onClick={handleOpenProject}
      >
        <Button
          className={`absolute right-3 top-3 z-20 w-7 h-7 rounded-full border-2 transition-all duration-200 ${
            selected
              ? '  border-sky-500 '
              : '  border-slate-400/50 hover:border-sky-400 text-transparent hover:text-slate-300'
          }`}
          size="icon"
          variant="ghost"
          onClick={handleSelectProject}
        >
          <Check className="w-4 h-4" />
        </Button>

        <div className="relative s aspect-video w-full overflow-hidden">
          <img
            src={displayThumbnail}
            alt={title}
            className="w-full h-full  object-cover transition-transform duration-500 group-hover:scale-120"
          />
          <div className="absolute inset-0 bg-liner-to-t from-slate-900 via-slate-900/20 to-transparent" />

          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <span
              className={`px-2.5 py-1 text-xs font-medium rounded-full border-2  ${statusColors[status] || statusColors.draft}`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
            <span className="flex items-center gap-1 px-2 py-1 text-xs rounded-full border border-slate-600/50">
              {visibility === 'public' ? (
                <Eye className="w-3 h-3" />
              ) : (
                <EyeOff className="w-3 h-3" />
              )}
              {visibility}
            </span>
          </div>
        </div>

        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold  line-clamp-1 group-hover:text-sky-400 transition-colors">
            {title}
          </CardTitle>
          <CardDescription className="  line-clamp-2 text-sm">
            {description}
          </CardDescription>
        </CardHeader>

        <CardContent className="pb-3">
          <div className="grid grid-cols-5 gap-1">
            <StatItem
              icon={BookOpen}
              count={stats.storiesGenerated}
              label="Stories"
            />
            <StatItem
              icon={Film}
              count={stats.scenesGenerated}
              label="Scenes"
            />
            <StatItem
              icon={Image}
              count={stats.sceneAssetsGenerated}
              label="Assets"
            />
            <StatItem
              icon={Music}
              count={stats.audiosGenerated}
              label="Audio"
            />
            <StatItem
              icon={Video}
              count={stats.videosGenerated}
              label="Videos"
            />
          </div>
        </CardContent>

        <CardFooter className="pt-0 border-t border-slate-700/50">
          <div className="flex items-center justify-between w-full text-xs  pt-3">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              Created {formatRelativeTime(createdAt)}
            </span>
            <span>Updated {formatRelativeTime(updatedAt)}</span>
          </div>
        </CardFooter>
      </Card>
    </Tilt>
  );
}

function StatItem({
  icon: Icon,
  count,
  label,
}: {
  icon: React.ElementType;
  count: number;
  label: string;
}) {
  return (
    <div
      className="flex flex-col items-center gap-0.5 p-1.5 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors"
      title={label}
    >
      <Icon className="w-3.5 h-3.5 " />
      <span className="text-xs font-medium  ">{count}</span>
    </div>
  );
}
