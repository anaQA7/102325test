import { Search, Globe, Menu, User } from "lucide-react";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-16 items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold text-rose-500">
            <svg className="h-8 w-8" viewBox="0 0 32 32" fill="currentColor">
              <path d="M16 1c2 0 3.46 1.28 4.5 3.16C21.64 6.3 22 8.62 22 11c0 3.82-1.87 7.5-5 10.5-3.13-3-5-6.68-5-10.5 0-2.38.36-4.7 1.5-6.84C14.54 2.28 15.99 1 16 1zm0 14c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4z"/>
            </svg>
          </div>
          <span className="text-xl font-bold text-rose-500">staybnb</span>
        </div>

        {/* Center Search */}
        <div className="hidden md:flex items-center gap-2 rounded-full border border-gray-300 px-4 py-2 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <span className="text-sm font-semibold">Anywhere</span>
          <div className="h-6 w-px bg-gray-300" />
          <span className="text-sm font-semibold">Any week</span>
          <div className="h-6 w-px bg-gray-300" />
          <span className="text-sm text-gray-600">Add guests</span>
          <div className="rounded-full bg-rose-500 p-2 ml-2">
            <Search className="h-3 w-3 text-white" />
          </div>
        </div>

        {/* Right Menu */}
        <div className="flex items-center gap-3">
          <Button variant="ghost" className="hidden md:flex text-sm font-semibold rounded-full">
            Airbnb your home
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Globe className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-2 rounded-full border border-gray-300 px-3 py-2 hover:shadow-md transition-shadow cursor-pointer">
            <Menu className="h-4 w-4" />
            <div className="rounded-full bg-gray-600 p-1">
              <User className="h-4 w-4 text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}