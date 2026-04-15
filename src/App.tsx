import { Navigate, Route, Routes, useLocation } from 'react-router';
import './App.css';
import { useSelector } from 'react-redux';
import { useAuthBootstrap } from '@/hooks/useAuthBootstrap';
import { useGetMeQuery } from './services/authApi';
import { Landing } from './pages/Landing.tsx';
import Login from './pages/unAuthOnly/Login.tsx';
import Signup from './pages/unAuthOnly/Signup.tsx';
import { About } from './pages/About.tsx';
import { Contact } from './pages/Contact.tsx';
import { Terms } from './pages/Terms.tsx';
import { CookiePolicy } from './pages/CookiePolicy.tsx';
import { Privacy } from './pages/Privacy.tsx';
import { Security } from './pages/Security.tsx';
import { GuestRoute } from './routes/GuestRoute.tsx';
import { AddNew } from './pages/AddNew.tsx';
import { StoryEditor } from './pages/authOnly/StoryEditor.tsx';
import { Scenes } from './pages/authOnly/Scenes.tsx';
import { NewShowcase } from './pages/authOnly/NewShowcase.tsx';
import { OutputVideo } from './pages/authOnly/OutputVideo.tsx';
import { Dashboard } from './pages/authOnly/Dashboard.tsx';
import { Projects } from './pages/authOnly/Projects.tsx';
import { CreateProject } from './pages/authOnly/CreateProject.tsx';
import SingleStory from './pages/authOnly/SingleStory.tsx';
import CreateContext from './pages/authOnly/CreateContext.tsx';
import { Settings } from './pages/authOnly/Settings.tsx';
import { Profile } from './pages/authOnly/Profile.tsx';
import { Examples } from './pages/Examples.tsx';
import { Tutorials } from './pages/Tutorials.tsx';
import { Documentation } from './pages/Documantation.tsx';
import { ApiPage } from './pages/ApiPage.tsx';
import { Toaster } from 'sonner';
import SingleProject from './pages/authOnly/SingleProject.tsx';
import type { RootState } from './store/index.ts';
import MainOutline from './components/layout/MainOutline.tsx';
import { LoaderCircle } from 'lucide-react';
import CreateStory from './pages/authOnly/CreateStory.tsx';
import { ThemeProvider } from '@/hooks/useTheme';

/** Redirects unauthenticated users to /login, passes through authenticated ones */
function RequireAuth({
  children,
  isAuth,
  isChecking,
}: {
  children: React.ReactNode;
  isAuth: boolean;
  isChecking: boolean;
}) {
  const location = useLocation();

  if (isChecking) {
    return (
      <div className="w-full h-full absolute bg-black/50 flex items-center justify-center">
        <LoaderCircle className="w-20 h-20 text-foreground animate-spin" />
      </div>
    );
  }

  if (!isAuth) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <>{children}</>;
}

function App() {
  useAuthBootstrap();

  const authChecked = useSelector(
    (state: RootState) => state.authBootstrap.checked
  );

  const { isSuccess: isAuth, isLoading: isAuthLoading, isUninitialized } =
    useGetMeQuery(undefined, {
    skip: !authChecked,
  });

  const isAuthChecking = !authChecked || isUninitialized || isAuthLoading;

  if (!authChecked) {
    return (
      <div className="w-full h-full absolute bg-black/50 flex items-center justify-center">
        <LoaderCircle className="w-20 h-20 text-foreground animate-spin" />
      </div>
    );
  }

  return (
    <ThemeProvider>
      <div className="h-full">
        <Toaster position="top-right" duration={2000} closeButton />

        <Routes>
          <Route path="/" element={<MainOutline />}>
            {/* Public pages — always registered */}
            <Route index element={<Landing />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="terms-of-service" element={<Terms />} />
            <Route path="cookie-policy" element={<CookiePolicy />} />
            <Route path="privacy-policy" element={<Privacy />} />
            <Route path="security" element={<Security />} />
            <Route path="examples" element={<Examples />} />
            <Route path="tutorials" element={<Tutorials />} />
            <Route path="docs" element={<Documentation />} />
            <Route path="api" element={<ApiPage />} />

            <Route
              path="login"
              element={
                <GuestRoute>
                  <Login />
                </GuestRoute>
              }
            />
            <Route
              path="signup"
              element={
                <GuestRoute>
                  <Signup />
                </GuestRoute>
              }
            />


            <Route path="app">
              <Route
                path="dashboard"
                element={
                  <RequireAuth isAuth={isAuth} isChecking={isAuthChecking}>
                    <Dashboard />
                  </RequireAuth>
                }
              />
              <Route
                path="projects"
                element={
                  <RequireAuth isAuth={isAuth} isChecking={isAuthChecking}>
                    <Projects />
                  </RequireAuth>
                }
              />
              <Route
                path="projects/create"
                element={
                  <RequireAuth isAuth={isAuth} isChecking={isAuthChecking}>
                    <CreateProject />
                  </RequireAuth>
                }
              />
              <Route
                path="projects/:projectId/context/create"
                element={
                  <RequireAuth isAuth={isAuth} isChecking={isAuthChecking}>
                    <CreateContext />
                  </RequireAuth>
                }
              />
              <Route
                path="projects/:projectId/stories/new"
                element={
                  <RequireAuth isAuth={isAuth} isChecking={isAuthChecking}>
                    <CreateStory />
                  </RequireAuth>
                }
              />
              <Route
                path="projects/:projectId/stories/:storyId"
                element={
                  <RequireAuth isAuth={isAuth} isChecking={isAuthChecking}>
                    <SingleStory />
                  </RequireAuth>
                }
              />
              <Route
                path="projects/:projectId"
                element={
                  <RequireAuth isAuth={isAuth} isChecking={isAuthChecking}>
                    <SingleProject />
                  </RequireAuth>
                }
              />
              <Route
                path="settings"
                element={
                  <RequireAuth isAuth={isAuth} isChecking={isAuthChecking}>
                    <Settings />
                  </RequireAuth>
                }
              />
              <Route
                path="profile"
                element={
                  <RequireAuth isAuth={isAuth} isChecking={isAuthChecking}>
                    <Profile />
                  </RequireAuth>
                }
              />
              <Route
                path="new"
                element={
                  <RequireAuth isAuth={isAuth} isChecking={isAuthChecking}>
                    <AddNew />
                  </RequireAuth>
                }
              />
              <Route
                path="new/story"
                element={
                  <RequireAuth isAuth={isAuth} isChecking={isAuthChecking}>
                    <StoryEditor />
                  </RequireAuth>
                }
              />
              <Route
                path="new/scenes"
                element={
                  <RequireAuth isAuth={isAuth} isChecking={isAuthChecking}>
                    <Scenes mode="new" />
                  </RequireAuth>
                }
              />
              <Route
                path="new/preview"
                element={
                  <RequireAuth isAuth={isAuth} isChecking={isAuthChecking}>
                    <NewShowcase />
                  </RequireAuth>
                }
              />
              <Route
                path="new/output"
                element={
                  <RequireAuth isAuth={isAuth} isChecking={isAuthChecking}>
                    <OutputVideo />
                  </RequireAuth>
                }
              />
            </Route>
          </Route>
        </Routes>
      </div>
    </ThemeProvider>
  );
}

export default App;
