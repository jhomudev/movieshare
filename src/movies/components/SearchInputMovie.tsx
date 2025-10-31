import { SearchIcon } from "@/components/icons";
import { Input } from "@heroui/input";

export const SearchInputMovie = () => {
  return (
    <div className="light w-full max-w-xl">
      <Input
        placeholder="Search movie"
        type="search"
        name="search"
        className="w-full"
        endContent={<SearchIcon className="text-slate-800" />}
      />
    </div>
  );
};
