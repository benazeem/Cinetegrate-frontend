import type { ImageStatus } from '@/types/scene.types';
 
interface SceneStatusBadgeProps {
  status: ImageStatus;
  large?: boolean;
}

export function SceneStatusBadge({
  status,
  large = false,
}: SceneStatusBadgeProps) {
  const config = {
    'not-generated': {
      label: 'Draft',
      bg: 'bg-slate-700',
      text: 'text-slate-300',
      border: 'border-slate-600',
      icon: '○',
      dotColor: 'bg-slate-500',
    },
    generating: {
      label: 'Generating',
      bg: 'bg-blue-900/50',
      text: 'text-blue-300',
      border: 'border-blue-700/50',
      icon: '⟳',
      dotColor: 'bg-blue-500 animate-pulse',
    },
    ready: {
      label: 'Ready',
      bg: 'bg-green-900/50',
      text: 'text-green-300',
      border: 'border-green-700/50',
      icon: '✓',
      dotColor: 'bg-green-500',
    },
    error: {
      label: 'Failed',
      bg: 'bg-red-900/50',
      text: 'text-red-300',
      border: 'border-red-700/50',
      icon: '✕',
      dotColor: 'bg-red-500',
    },
  };

  const cfg = config[status];
  const sizeClasses = large
    ? 'px-3 py-1.5 text-sm gap-2'
    : 'px-2 py-0.5 text-xs gap-1';

  if (!cfg) {
    return (
      <div
        className={`
          inline-flex items-center gap-1.5 rounded-full border
          bg-gray-800 text-gray-300 border-gray-700
          ${sizeClasses}
          font-medium transition-all
        `}
        title={status}
      >
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-gray-500" />
        <span>{large ? 'Unknown' : '?'}</span>
      </div>
    );
  }

  return (
    <div
      className={`
        inline-flex items-center gap-1.5 rounded-full border
        ${cfg.bg} ${cfg.text} ${cfg.border}
        ${sizeClasses}
        font-medium transition-all
      `}
    >
      <span
        className={`inline-block w-1.5 h-1.5 rounded-full ${cfg.dotColor}`}
      />
      <span>{large ? cfg.label : cfg.icon}</span>
    </div>
  );
}
