import { HeaderAuth } from "./HeaderAuth";
import { HeaderPublic } from "./HeaderPublic";

interface HeaderProps {
  isAuthenticated: boolean;
}

export function Header({ isAuthenticated }: HeaderProps) {
  return (
    <> <header className=" inset-x-0 top-0 z-4000">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"> 
        <div className="mt-3 flex h-14 items-center justify-between rounded-full bg-background/60 border border-white/10 shadow-soft backdrop-blur-2xl">
          {isAuthenticated ? <HeaderAuth /> : <HeaderPublic />}
        </div>
      </div>
    </header>


    </>)

}
