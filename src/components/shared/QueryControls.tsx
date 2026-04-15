export type SortOrder = 'asc' | 'desc';

export type QueryControlsProps = {
  status: string;
  onStatusChange: (status: string) => void;

  sortBy: string;
  onSortByChange: (sortBy: string) => void;

  sortOrder: SortOrder;
  onSortOrderChange: (order: SortOrder) => void;

  limit: number;
  onLimitChange: (limit: number) => void;

  statusOptions: { label: string; value: string }[];
  sortByOptions: { label: string; value: string }[];
  limitOptions?: number[];
};

function QueryControls({
  status,
  onStatusChange,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderChange,
  limit,
  onLimitChange,
  statusOptions,
  sortByOptions,
  limitOptions = [10, 20, 30, 50, 100],
}: QueryControlsProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Status */}
      <select
        title="item status"
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        className="px-3 py-2 rounded-md bg-background border border-border text-sm"
      >
        {statusOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      <div className="w-px h-6 bg-border opacity-50" />

      {/* Sort By */}
      <select
        title="sort By"
        value={sortBy}
        onChange={(e) => onSortByChange(e.target.value)}
        className="px-3 py-2 rounded-md bg-background border border-border text-sm"
      >
        {sortByOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {/* Sort Order */}
      <button
        type="button"
        onClick={() => onSortOrderChange(sortOrder === 'asc' ? 'desc' : 'asc')}
        className="px-3 py-2 rounded-md bg-background border border-border text-sm"
        title="Toggle sort order"
      >
        {sortOrder === 'asc' ? '↑ Asc' : '↓ Desc'}
      </button>

      <div className="w-px h-6 bg-border opacity-50" />

      {/* Limit */}
      <select
        title="query limit"
        value={limit}
        onChange={(e) => onLimitChange(Number(e.target.value))}
        className="px-3 py-2 rounded-md bg-background border border-border text-sm"
      >
        {limitOptions.map((l) => (
          <option key={l} value={l}>
            {l} / page
          </option>
        ))}
      </select>
    </div>
  );
}

export default QueryControls;
