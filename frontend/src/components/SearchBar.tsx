import { useState } from "react";
import type { FormEvent } from "react";

type SearchIconProps = {
  className?: string;
};

function SearchIcon({ className }: SearchIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

type SearchBarProps = {
  onSearch?: (query: string) => void;
};

function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch?.(query.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="flex w-full min-w-0 items-stretch gap-2 @xl:w-auto @xl:flex-1"
    >
      <div className="flex min-w-0 flex-1 items-center rounded-lg border border-border bg-surface px-3 py-2 transition-colors focus-within:border-dpd-black">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder=""
          aria-label="Keresés"
          className="min-w-0 flex-1 bg-transparent text-text outline-none placeholder:text-text-muted"
        />
        <SearchIcon className="h-5 w-5 shrink-0 text-text-muted" />
      </div>

      <button
        type="submit"
        className="shrink-0 cursor-pointer rounded-lg border border-dpd-red bg-dpd-red px-4 py-2 text-white transition-all hover:bg-surface hover:text-dpd-red dark:hover:bg-white"
      >
        Keresés
      </button>
    </form>
  );
}

export default SearchBar;
