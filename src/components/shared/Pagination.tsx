import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import type { PaginationMeta, PaginationParams } from '@/services/projectsApi';

interface ParamsData extends PaginationParams {
  status: string;
  base: string;
}

type PaginationData = {
  pagination?: PaginationMeta;
  queryParams: ParamsData;
};

function GlobalPagination({ pagination, queryParams }: PaginationData) {
  if (!pagination || pagination.totalPages === 0) return null;

  const { page, totalPages, hasPrev, hasNext } = pagination;
  const { base, status, limit, sortOrder, sortBy } = queryParams;

  const makeHref = (p: number) =>
    `${base}?page=${p}&status=${status}&limit=${limit}&sortBy=${sortBy}&sortOrder=${sortOrder}`;

  return (
    <Pagination className="mt-10">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={hasPrev ? makeHref(page - 1) : undefined}
            className={!hasPrev ? 'pointer-events-none opacity-50' : ''}
          />
        </PaginationItem>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <PaginationItem key={p}>
            <PaginationLink href={makeHref(p)} isActive={p === page}>
              {p}
            </PaginationLink>
          </PaginationItem>
        ))}

        <PaginationItem>
          <PaginationNext
            href={hasNext ? makeHref(page + 1) : undefined}
            className={!hasNext ? 'pointer-events-none opacity-50' : ''}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

export default GlobalPagination;
