import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import {
  ArrowLeft,
  Edit2,
  Trash2,
  Plus,
  BookOpen,
  Image,
  Settings,
} from 'lucide-react';

import {
  useGetProjectByIdQuery,
  useUpdateProjectStatusMutation,
  useUpdateProjectVisibilityMutation,
  useDeleteProjectMutation,
} from '@/services/projectsApi';
import {
  type Project} from '@/types/project.types';
import { useGetProjectStoriesQuery } from '@/services/storyApi';
import { useListContextProfilesQuery } from '@/services/contextProfileApi';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SingleProjectHeader } from '@/components/single-project/Header';
import { toast } from 'sonner';
import Overview from '@/components/single-project/Overview';
import { EMPTY_GENERATION_COUNTS } from '@/constants/project';

const SingleProject: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const {
    data: project,
    isLoading,
    error,
  } = useGetProjectByIdQuery(projectId!);

  const { data: storiesData, isLoading: isLoadingStories } =
    useGetProjectStoriesQuery(
      { projectId: projectId!, params: { limit: 10 } },
      { skip: !projectId }
    );

  const stories = storiesData?.items || [];

  const { data: contextData, isLoading: isLoadingContext } =
    useListContextProfilesQuery({ projectId: projectId }, { skip: !projectId });

  const [updateStatus] = useUpdateProjectStatusMutation();
  const [updateVisibility] = useUpdateProjectVisibilityMutation();
  const [deleteProject] = useDeleteProjectMutation();

  const handleStatusChange = async (
    newStatus: 'active' | 'draft' | 'archive'
  ) => {
    try {
      await updateStatus({ projectId: projectId!, status: newStatus }).unwrap();
      toast.success(`Project status updated to ${newStatus}`);
    } catch {
      toast.error('Failed to update project status');
    }
  };

  const handleVisibilityToggle = async () => {
    const newVisibility =
      (project as Project)?.visibility === 'public' ? 'private' : 'public';
    try {
      await updateVisibility({
        projectId: projectId!,
        visibility: newVisibility,
      }).unwrap();
      toast.success(`Project is now ${newVisibility}`);
    } catch {
      toast.error('Failed to update visibility');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await deleteProject(projectId!).unwrap();
        toast.success('Project deleted');
        navigate('/app/projects');
      } catch {
        toast.error('Failed to delete project');
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500"></div>
          <p className="text-slate-400">Loading project...</p>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-slate-400 text-lg">Project not found</p>
        <Button variant="outline" onClick={() => navigate('/app/projects')}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Projects
        </Button>
      </div>
    );
  }

  const projectData = project as Project;

  const contexts = contextData?.items || [];
  const stats = projectData.generationCounts || EMPTY_GENERATION_COUNTS;

  if (!projectId) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-6 max-w-7xl">
      <SingleProjectHeader
        projectId={projectId}
        project={projectData}
        onBack={() => navigate('/app/projects')}
        onDelete={handleDelete}
        onToggleVisibility={handleVisibilityToggle}
        onStatusChange={handleStatusChange}
      />

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-4"
      >
        <TabsList className="bg-slate-800/50 border border-slate-700">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="stories">Stories</TabsTrigger>
          <TabsTrigger value="assets">Assets</TabsTrigger>
          <TabsTrigger value="context">Context</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Overview
            projectId={projectId}
            stories={stories}
            contexts={contexts}
            isLoadingStories={isLoadingStories}
            isLoadingContext={isLoadingContext}
            stats={stats}
          />
        </TabsContent>

        <TabsContent value="stories">
          <Card className="bg-slate-900/60 border-slate-700">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Stories</CardTitle>
                <CardDescription>All stories in this project</CardDescription>
              </div>
              <Button asChild>
                <Link to={`/app/projects/${projectId}/videos/create`}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Video
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              {isLoadingStories ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-500"></div>
                </div>
              ) : stories.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-30" />
                  <p className="text-lg mb-2">No stories yet</p>
                  <p className="text-sm mb-4">
                    Create a video to generate and manage stories
                  </p>
                  <Button asChild>
                    <Link to={`/app/projects/${projectId}/videos/create`}>
                      <Plus className="w-4 h-4 mr-2" />
                      Create Video
                    </Link>
                  </Button>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {stories.map((story) => (
                    <Card
                      key={story.id}
                      className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-colors cursor-pointer"
                      onClick={() =>
                        navigate(
                          `/app/projects/${projectId}/stories/${story.id}`
                        )
                      }
                    >
                      <CardHeader className="pb-2">
                        <div className="flex items-start justify-between">
                          <CardTitle className="text-base">
                            {story.title}
                          </CardTitle>
                          <span
                            className={`px-2 py-0.5 text-xs rounded-full ${
                              story.status === 'active'
                                ? 'bg-emerald-500/20 text-emerald-400'
                                : 'bg-amber-500/20 text-amber-400'
                            }`}
                          >
                            {story.status}
                          </span>
                        </div>
                        <CardDescription className="line-clamp-2">
                          {story.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span>{story.platform}</span>
                          <span>•</span>
                          <span>
                            {story.content?.authorType === 'ai'
                              ? 'AI Generated'
                              : 'Manual'}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Assets Tab */}
        <TabsContent value="assets">
          <Card className="bg-slate-900/60 border-slate-700">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Assets</CardTitle>
                <CardDescription>Media assets for this project</CardDescription>
              </div>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Upload Asset
              </Button>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12 text-slate-400">
                <Image className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p className="text-lg mb-2">No assets yet</p>
                <p className="text-sm">
                  Upload images, audio, or video files for your project
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Context Tab */}
        <TabsContent value="context">
          <Card className="bg-slate-900/60 border-slate-700">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Context Profiles</CardTitle>
                <CardDescription>
                  AI generation settings and rules
                </CardDescription>
              </div>
              <Button asChild>
                <Link to={`/app/projects/${projectId}/context/create`}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Context
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              {isLoadingContext ? (
                <div className="flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-500"></div>
                </div>
              ) : contexts.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <Settings className="w-16 h-16 mx-auto mb-4 opacity-30" />
                  <p className="text-lg mb-2">No context profiles</p>
                  <p className="text-sm mb-4">
                    Add context to guide AI generation
                  </p>
                  <Button asChild>
                    <Link to={`/app/projects/${projectId}/context/create`}>
                      <Plus className="w-4 h-4 mr-2" />
                      Create Context Profile
                    </Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {contexts.map((ctx) => (
                    <Card
                      key={ctx.id}
                      className="bg-slate-800/50 border-slate-700"
                    >
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <CardTitle className="text-base">
                              {ctx.name}
                            </CardTitle>
                            {ctx.isDefaultForProject && (
                              <span className="px-2 py-0.5 text-xs bg-sky-500/20 text-sky-400 rounded-full">
                                Default
                              </span>
                            )}
                          </div>
                          <Button variant="ghost" size="sm">
                            <Edit2 className="w-4 h-4" />
                          </Button>
                        </div>
                        {ctx.description && (
                          <CardDescription>{ctx.description}</CardDescription>
                        )}
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-slate-500 text-xs mb-1">Genre</p>
                            <p className="text-slate-200 capitalize">
                              {ctx.genre}
                            </p>
                          </div>
                          <div>
                            <p className="text-slate-500 text-xs mb-1">Mood</p>
                            <p className="text-slate-200 capitalize">
                              {ctx.mood}
                            </p>
                          </div>
                          <div>
                            <p className="text-slate-500 text-xs mb-1">Style</p>
                            <p className="text-slate-200 capitalize">
                              {ctx.style}
                            </p>
                          </div>
                          <div>
                            <p className="text-slate-500 text-xs mb-1">
                              Environment
                            </p>
                            <p className="text-slate-200 capitalize">
                              {ctx.environment?.type}
                            </p>
                          </div>
                        </div>
                        {ctx.characters && ctx.characters.length > 0 && (
                          <div className="mt-4 pt-4 border-t border-slate-700">
                            <p className="text-slate-500 text-xs mb-2">
                              Characters
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {ctx.characters.map((char, idx) => (
                                <span
                                  key={idx}
                                  className="px-2 py-1 text-xs bg-slate-700 text-slate-300 rounded"
                                >
                                  {char.name}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings">
          <Card className="bg-slate-900/60 border-slate-700">
            <CardHeader>
              <CardTitle>Project Settings</CardTitle>
              <CardDescription>
                Configure project options and preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Basic Info */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-slate-200">
                  Basic Information
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm text-slate-400">
                      Project Title
                    </label>
                    <p className="text-slate-200">{projectData.title}</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-slate-400">Status</label>
                    <p className="text-slate-200 capitalize">
                      {projectData.status}
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-slate-400">Description</label>
                  <p className="text-slate-200">{projectData.description}</p>
                </div>
              </div>

              {/* Danger Zone */}
              <div className="pt-6 border-t border-slate-700">
                <h3 className="text-lg font-medium text-red-400 mb-4">
                  Danger Zone
                </h3>
                <div className="flex items-center justify-between p-4 border border-red-500/30 rounded-lg bg-red-500/5">
                  <div>
                    <p className="font-medium text-slate-200">
                      Delete this project
                    </p>
                    <p className="text-sm text-slate-400">
                      Once deleted, this project cannot be recovered.
                    </p>
                  </div>
                  <Button variant="destructive" onClick={handleDelete}>
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Project
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SingleProject;
