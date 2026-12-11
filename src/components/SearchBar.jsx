export default function SearchBar({ searchTerm, onSearch }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        className="search-input"
        placeholder="Search food by name..."
        value={searchTerm}
        onChange={(e) => onSearch(e.target.value)}
        aria-label="Search food by name"
      />
      {searchTerm && (
        <button
          type="button"
          className="clear-search-btn"
          onClick={() => onSearch("")}
          aria-label="Clear search"
        >
          ✕
        </button>
      )}
    </div>
  );
}