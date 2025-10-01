import Link from "next/link";
import React from "react";
import { Button } from "../../ui/button";
import SearchInput from "./searchInput";
import ToggleMode from "./toggle-mode";

const Navbar = () => {
  return (
    <div className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Left Section: Logo */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center text-3xl">
              <span className="bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent font-bold">
                Word
              </span>
              <span className="font-semibold">Wave</span>
            </Link>
          </div>

          {/* Center Section: Links (hidden on mobile) */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/articles" className="hover:text-purple-600">
              Articles
            </Link>
            <Link href="/Tutorials" className="hover:text-purple-600">
              Tutorials
            </Link>
            <Link href="/about" className="hover:text-purple-600">
              About
            </Link>
            <Link href="/Dashboard" className="hover:text-purple-600">
              Dashboard
            </Link>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <SearchInput />
            <ToggleMode />

            {/* Login / SignUp buttons (hidden on mobile) */}
            <div className="hidden md:flex items-center gap-2">
              <Button>Login</Button>
              <Button>SignUp</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

