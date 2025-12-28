import { Button, buttonVariants } from "@/components/ui/button";

import Link from "next/link";
import React from "react";
const Navbar = () => {
  return (
    <nav className="w-full py-5 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <Link href="/">
          <h1 className="text-3xl font-bold">
            Next<span className="text-blue-500">Pro</span>
          </h1>
        </Link>
        <div className="flex items-center gap-5">
          <Link href="/">Home</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/create">Create</Link>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {/* <Button variant="default">
          <Link href="/auth/signup">Sign Up</Link>
        </Button> */}
        <Link className={buttonVariants()} href="/auth/signup">Sign Up</Link>
        <Link className={buttonVariants({variant:'secondary'})} href="/auth/login">Login</Link>
      </div>
    </nav>
  );
};

export default Navbar;
