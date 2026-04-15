import type { Project, ProjectStatus } from '@/services/projectsApi';
import { ProjectCard } from './ProjectCard';

function CardsHolder({
  projects,
  projectType,
  selectMany,
  setSelectMany,
  selectAll,
  setSelectAll,
}: {
  projects?: Project[];
  projectType: ProjectStatus;
  selectMany: string[];
  setSelectMany: React.Dispatch<React.SetStateAction<string[]>>;
  selectAll: boolean;
  setSelectAll: React.Dispatch<React.SetStateAction<boolean>>;
  total: number;
}) {
  return (
    <>
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 min-h-72">
        {projects &&
          projects.length > 0 &&
          projects.map((p: Project) => (
            <ProjectCard
              key={p.id}
              id={p.id}
              title={p.title}
              description={p.description ?? ''}
              status={p.status}
              visibility={p.visibility}
              createdAt={p.createdAt}
              updatedAt={p.updatedAt}
              generationCounts={p.generationCounts}
              selectMany={selectMany}
              setSelectMany={setSelectMany}
              selectAll={selectAll}
              setSelectAll={setSelectAll}
              total={projects.length}
            />
          ))}
        {(!projects || projects.length === 0) && (
          <p className="text-center col-span-full text-slate-400">
            No projects found.{' '}
            {projectType === 'active'
              ? 'Create your first project to get started!'
              : projectType === 'archive'
                ? "You haven't archived any projects yet."
                : "You haven't deleted any projects yet."}
          </p>
        )}
      </div>
    </>
  );
}

export default CardsHolder;
