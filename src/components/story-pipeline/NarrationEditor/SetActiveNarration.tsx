import { useSwitchActiveNarrationMutation } from '@/services/narrationApi';

export function SetActiveNarration({ narrations }: any) {
  const [switchActive] = useSwitchActiveNarrationMutation();

  return (
    <div className="space-y-2">
      <h4 className="text-sm font-medium">Versions</h4>

      {narrations.map((n: any) => (
        <div
          key={n.id}
          className="flex justify-between border p-2 rounded"
        >
          <span>
            v{n.version} · {n.source}
          </span>

          <button
            onClick={() => switchActive(n.id)}
            className={`px-3 py-1 rounded text-sm
              ${n.active ? 'bg-primary text-white' : 'border'}
            `}
          >
            {n.active ? 'Active' : 'Use'}
          </button>
        </div>
      ))}
    </div>
  );
}