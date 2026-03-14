export default function SearchBar({ query, onSearch }) {
    return (
        <input
            type="text"
            value={query}
            onChange={onSearch}
            placeholder="Search by author..."
            className="w-full border border-gray-300 rounded-lg px-4 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
    );
}
