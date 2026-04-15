import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import logo from "@/assets/logo/LogoDark.png";
import { ThemeSelector } from "@/components/shared/ThemeSelector";

const navItems = [
  { label: "Features", href: "#features" },
  { label: "Demos", href: "#demo" },
  { label: "Pricing", href: "#pricing" },
];

export function HeaderPublic() {
  return (
    <>
      <Link
        to="/"
        className="ml-4 text-lg font-semibold tracking-tight flex items-center gap-1"
      >
        <img src={logo} alt="Logo" className="h-12" />
        <span>Imagine</span>
        <span className="text-red-800 text-shadow">Reels</span>
      </Link>

      {/* Desktop nav */}
      <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="hover:text-foreground transition-colors"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Auth buttons (desktop) */}
      <div className="hidden md:flex items-center gap-3 mr-3">
        <ThemeSelector />
        <Link to="/login">
          <Button variant="ghost" size="sm">
            Login
          </Button>
        </Link>
        <Link to="/signup">
          <Button size="sm" className="rounded-full px-5">
            Sign up
          </Button>
        </Link>
      </div>

      {/* Mobile menu */}
      <div className="flex md:hidden items-center gap-1 mr-2">
        <ThemeSelector />
        <Link to="/login">
          <Button variant="ghost" size="sm">
            Login
          </Button>
        </Link>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="rounded-full">
              <Menu className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="bg-background/90 backdrop-blur-2xl px-2 rounded-l-xl"
          >
            <div className="mt-10 flex flex-col gap-4 text-sm">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-foreground"
                >
                  {item.label}
                </a>
              ))}
              <Link to="/signup">
                <Button className="w-full mt-4">Get Started</Button>
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>);
}
