import { MagnifyingGlass, X } from "@phosphor-icons/react";

import "./SearchBar.css";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  autoFocus?: boolean;
  disabled?: boolean;
}

const SearchBar = ({
  value,
  onChange,
  placeholder = "Search...",
  className = "",
  autoFocus = false,
  disabled = false,
}: SearchBarProps) => {
  return (
    <div className={`search-bar ${className}`}>
      <MagnifyingGlass size={19} weight="regular" className="search-bar-icon" />

      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        disabled={disabled}
        aria-label="Search"
      />

      {value ? (
        <button
          type="button"
          className="search-clear-btn"
          onClick={() => onChange("")}
          aria-label="Clear search"
          disabled={disabled}
        >
          <X size={16} />
        </button>
      ) : (
        <span className="search-shortcut">⌘ K</span>
      )}
    </div>
  );
};

export default SearchBar;
