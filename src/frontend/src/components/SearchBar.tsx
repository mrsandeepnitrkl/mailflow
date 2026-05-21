import { useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function SearchBar() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate({
        to: "/mail/$folder",
        params: { folder: "inbox" },
        search: { q: query.trim() } as Record<string, string>,
      });
      setFocused(false);
      inputRef.current?.blur();
    }
  };

  const handleClear = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <form
      onSubmit={handleSubmit}
      className={`relative flex items-center transition-smooth ${
        focused ? "w-full max-w-2xl" : "w-full max-w-lg"
      }`}
    >
      <div
        className={`flex items-center w-full rounded-2xl px-4 py-2 gap-3 transition-smooth ${
          focused
            ? "bg-card shadow-elevated ring-2 ring-primary/30"
            : "bg-muted hover:bg-muted/80"
        }`}
      >
        <Search className="text-muted-foreground shrink-0" size={18} />
        <input
          ref={inputRef}
          data-ocid="search.search_input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Search mail…"
          className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none min-w-0"
          aria-label="Search emails"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="text-muted-foreground hover:text-foreground transition-colors duration-200"
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
        {!focused && (
          <kbd className="hidden sm:flex items-center px-1.5 py-0.5 text-xs text-muted-foreground bg-background/60 rounded border border-border">
            /
          </kbd>
        )}
      </div>
    </form>
  );
}
