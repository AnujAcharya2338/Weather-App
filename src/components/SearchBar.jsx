function SearchBar({ city, onCityChange, onSearch }) {
  function handleKeyDown(e) {
    if (e.key === "Enter") onSearch();
  }

  return (
    <div className="flex gap-2 w-full max-w-md">
      <input
        type="text"
        placeholder="Enter city name..."
        value={city}
        onChange={(e) => onCityChange(e.target.value)}
        onKeyDown={handleKeyDown}
        className="flex-1 px-4 py-2 rounded-xl border border-white/30 bg-white/20 text-white placeholder-white/60 outline-none focus:border-white"
      />
      <button
        onClick={onSearch}
        className="px-5 py-2 bg-white text-blue-500 font-semibold rounded-xl hover:bg-blue-50 transition"
      >
        Search
      </button>
    </div>
  );
}

export default SearchBar;
