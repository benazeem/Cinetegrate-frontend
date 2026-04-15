import { Outlet } from 'react-router';
import { Header } from './header/Header';
import { Footer } from './Footer';
import { ScrollToTop } from './ScrollToTop';
import { useAppSelector } from '@/hooks/redux';

function MainOutline() {
  const { isAuthenticated } = useAppSelector((state) => state.auth);

  return (
    <>
      <div className="pointer-events-none absolute h-screen w-screen inset-0 bg-linear-to-br from-accent/10 via-background to-background" />
      <ScrollToTop />
      <Header isAuthenticated={isAuthenticated} />
      <div className="pb-10 bg-background text-foreground  mx-auto ">
        <main className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mt-6">
            <Outlet />
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}

export default MainOutline;
