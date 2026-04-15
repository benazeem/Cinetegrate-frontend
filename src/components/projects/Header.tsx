import QueryControls, { type SortOrder } from '../shared/QueryControls';
import type { PaginationMeta } from '@/services/projectsApi';

type HeaderProps = {
  projectType: string;
  pagination?: PaginationMeta;
  projectsCount?: number;

  status: string;
  onStatusChange: (status: string) => void;

  sortBy: string;
  onSortByChange: (value: string) => void;

  sortOrder: SortOrder;
  onSortOrderChange: (order: SortOrder) => void;

  limit: number;
  onLimitChange: (limit: number) => void;
};

function Header({
  projectType,
  pagination,
  projectsCount,

  status,
  onStatusChange,
  sortBy,
  onSortByChange,
  sortOrder,
  onSortOrderChange,
  limit,
  onLimitChange,
}: HeaderProps) {
  const title = projectType.charAt(0).toUpperCase() + projectType.slice(1);

  return (
    <div className="mb-4 flex justify-between items-center">
      {projectsCount && projectsCount > 0 ? (
        <div className="flex items-center gap-4 p-2 text-2xl font-semibold">
          <h2>{title} Projects</h2>
          <span className="text-muted-foreground">{pagination?.total}</span>
        </div>
      ) : (
        <h2 className="text-2xl font-semibold mb-4">No {title} Projects</h2>
      )}

      <QueryControls
        status={status}
        onStatusChange={onStatusChange}
        sortBy={sortBy}
        onSortByChange={onSortByChange}
        sortOrder={sortOrder}
        onSortOrderChange={onSortOrderChange}
        limit={limit}
        onLimitChange={onLimitChange}
        statusOptions={[
          { label: 'Active', value: 'active' },
          { label: 'Draft', value: 'draft' },
          { label: 'Archived', value: 'archive' },
          { label: 'Deleted', value: 'delete' },
        ]}
        sortByOptions={[
          { label: 'Created At', value: 'createdAt' },
          { label: 'Updated At', value: 'updatedAt' },
          { label: 'Title', value: 'title' },
        ]}
      />
    </div>
  );
}

export default Header;
