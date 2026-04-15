import GlobalPagination from '@/components/shared/Pagination';
import CardsHolder from '@/components/projects/CardsHolder';
import { Button } from '@/components/ui/button';
import {
  useArchiveManyProjectsMutation,
  useDeleteManyProjectsMutation,
  useGetProjectsQuery,
  usePermanentDeleteManyProjectsMutation,
  useRestoreManyProjectsMutation,
  useUnarchiveManyProjectsMutation,
  type ProjectStatus,
} from '@/services/projectsApi';
import Header from '@/components/projects/Header';
import { Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { toast } from 'sonner';

export function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawProjectType = searchParams.get('status');
  const page = searchParams.get('page') ?? '1';
  const limit = searchParams.get('limit') ?? '3';
  const sortBy = searchParams.get('sortBy') ?? 'createdAt';
  const rawSortOrder = searchParams.get('sortOrder');

  const sortOrder: 'asc' | 'desc' =
    rawSortOrder === 'asc' || rawSortOrder === 'desc' ? rawSortOrder : 'desc';

  const projectType: ProjectStatus =
    rawProjectType === 'archive' ||
    rawProjectType === 'delete' ||
    rawProjectType === 'draft'
      ? rawProjectType
      : 'active';

  const baseParams = {
    page: '1',
    status: 'active',
    limit: '10',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  };

  const updatedParams = {
    page,
    status: projectType,
    limit,
    sortBy,
    sortOrder,
  };

  const [deleteManyProjects, { isLoading: deleting }] =
    useDeleteManyProjectsMutation();

  const [permanentDeleteManyProjects, { isLoading: permanentlyDeleting }] =
    usePermanentDeleteManyProjectsMutation();

  const [restoreManyProjects, { isLoading: restoring }] =
    useRestoreManyProjectsMutation();

  const [archiveManyProjects, { isLoading: archiving }] =
    useArchiveManyProjectsMutation();
  const [unarchiveManyProjects, { isLoading: unarchiving }] =
    useUnarchiveManyProjectsMutation();

  const [selectMany, setSelectMany] = useState([] as string[]);
  const [selectAll, setSelectAll] = useState(false);

  useEffect(() => {
    const nextParams: Record<string, string> = {};

    let changed = false;

    for (const [key, defaultValue] of Object.entries(baseParams)) {
      const value = searchParams.get(key);

      if (value === null) {
        nextParams[key] = defaultValue;
        changed = true;
      } else {
        nextParams[key] = value;
      }
    }

    if (changed) {
      setSearchParams(nextParams, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { data: projects, isFetching } = useGetProjectsQuery({
    ...updatedParams,
    page: Number(updatedParams.page),
    limit: Number(updatedParams.limit),
  });

  console.log('Projects data:', projects);

  useEffect(() => {
    if (!projects?.pagination) return;

    const { page, hasPrev } = projects.pagination;

    if ((projects.items?.length ?? 0) === 0 && hasPrev && page > 1) {
      setSearchParams(
        {
          status: projectType,
          page: String(page - 1),
        },
        { replace: true }
      );
    }
  }, [
    projects?.items?.length,
    projects?.pagination,
    projectType,
    setSearchParams,
  ]);

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectMany([]);
      setSelectAll(false);
    } else {
      const allProjectIds = projects?.items
        ? projects.items.map((p) => p.id)
        : [];
      setSelectMany(allProjectIds);
      setSelectAll(true);
    }
  };

  const handleArchieveMultipleProjects = async () => {
    if (selectMany.length === 0 && !selectAll) {
      toast.error('No projects selected for archiving');
      return;
    }
    await archiveManyProjects({
      projectIds: selectMany,
    }).unwrap();
    setSelectAll(false);
    setSelectMany([]);
    return;
  };

  const handleDeleteMultiProjects = async () => {
    if (selectMany.length === 0 && !selectAll) {
      toast.error('No projects selected for deletion');
      return;
    }

    if (projectType === 'delete') {
      await permanentDeleteManyProjects({
        projectIds: selectMany,
      }).unwrap();
      setSelectMany([]);
      setSelectAll(false);
      return;
    }

    await deleteManyProjects({
      projectIds: selectMany,
    }).unwrap();

    setSelectMany([]);
    setSelectAll(false);
    return;
  };

  const handleRestoreProjects = async () => {
    if (selectMany.length === 0 && !selectAll) {
      toast.error('No projects selected for restoring');
      return;
    }

    await restoreManyProjects({
      projectIds: selectMany,
    }).unwrap();
    setSelectAll(false);
    setSelectMany([]);
    return;
  };

  const handleUnarchiveProjects = async () => {
    if (selectMany.length === 0 && !selectAll) {
      toast.error('No projects selected for unarchiving');
      return;
    }
    await unarchiveManyProjects({
      projectIds: selectMany,
    }).unwrap();
    setSelectAll(false);
    setSelectMany([]);
    return;
  };

  return (
    <>
      {isFetching && (
        <div className="w-full h-full absolute flex items-center justify-center bg-black/50 text-gray-50">
          Loading...
        </div>
      )}

      <Header
        projectType={projectType}
        pagination={projects?.pagination}
        projectsCount={projects?.items?.length}
        status={projectType}
        onStatusChange={(value) =>
          setSearchParams({ ...updatedParams, status: value, page: '1' })
        }
        sortBy={sortBy}
        onSortByChange={(value) =>
          setSearchParams({
            ...updatedParams,
            sortBy: value,
          })
        }
        sortOrder={sortOrder}
        onSortOrderChange={(value) => {
          setSearchParams({
            ...updatedParams,
            sortOrder: value,
          });
        }}
        limit={Number(limit)}
        onLimitChange={(value) =>
          setSearchParams({ ...updatedParams, limit: String(value) })
        }
      />

      <div className="flex justify-between items-center mb-4">
        <div className="w-full flex items-center justify-between p-2">
          <Button asChild>
            <Link to="/app/projects/create">Create Project</Link>
          </Button>
        </div>
        {selectMany.length > 0 && (
          <div className="flex">
            <Button
              className="mr-6"
              disabled={deleting || permanentlyDeleting}
              onClick={handleDeleteMultiProjects}
            >
              {projectType === 'delete' ? 'Permanent Delete' : 'Delete'}
            </Button>
            {(projectType === 'active' || projectType === 'draft') && (
              <Button
                disabled={archiving}
                onClick={handleArchieveMultipleProjects}
              >
                Archive
              </Button>
            )}

            {projectType === 'archive' && (
              <Button disabled={unarchiving} onClick={handleUnarchiveProjects}>
                Unarchive
              </Button>
            )}
            {projectType === 'delete' && (
              <Button disabled={restoring} onClick={handleRestoreProjects}>
                Restore
              </Button>
            )}
          </div>
        )}

        <Button
          disabled={!projects?.items?.length}
          className={`w-6 h-6 ml-4 rounded-full border-amber-50 bg-transparent border-2 z-20  right-3 top-3 ${selectAll ? '' : ''}`}
          size={'xs'}
          variant={'ghost'}
          onClick={handleSelectAll}
        >
          {selectAll ? <Check className="hover:text-black bold" /> : ''}
        </Button>
      </div>
      <CardsHolder
        projects={projects?.items}
        projectType={projectType}
        selectMany={selectMany}
        setSelectMany={setSelectMany}
        selectAll={selectAll}
        setSelectAll={setSelectAll}
        total={projects?.pagination?.total || 0}
      />
      <GlobalPagination
        pagination={projects?.pagination}
        queryParams={{ ...updatedParams, base: 'projects', page: Number(updatedParams.page), limit: Number(updatedParams.limit) }}
      />
    </>
  );
}
