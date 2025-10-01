import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import React from "react";

const SearchInput = () => {
  return (
    <form action="">
      <div className="relative">
        <Search className="absolute  top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input type="text" name="search" placeholder="Search articles"  className="pl-10"  />
      </div>
    </form>
  );
};

export default SearchInput;
