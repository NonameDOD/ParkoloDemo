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

function SearchBar() {
  return (
    <div className="ml-auto flex w-64 shrink-0 items-center rounded-lg border border-border bg-surface px-3 py-2 transition-colors focus-within:border-dpd-red">
      <input
        type="text"
        placeholder="Keresés..."
        className="min-w-0 flex-1 bg-transparent text-text outline-none placeholder:text-text-muted"
      />

      <SearchIcon className="h-5 w-5 shrink-0 text-text-muted" />
    </div>
  );
}

export default SearchBar;