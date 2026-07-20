function SearchBar({ searchTerm, onSearch }) {
  return (
    <input
      type="text"
      placeholder="Search Employee"
      value={searchTerm}
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}
export default SearchBar;
