import { useReducer, useState, useCallback, useMemo } from "react";
import { useFetchPhotos } from "./hooks/useFetchPhotos";
import { favouritesReducer, initialState } from "./reducers/favouritesReducer";
import Gallery from "./components/Gallery";
import SearchBar from "./components/SearchBar";

export default function App() {
  const { photos, loading, error } = useFetchPhotos();
  const [state, dispatch] = useReducer(favouritesReducer, initialState);
  const [query, setQuery] = useState("");

  // useCallback — so this function isn't recreated on every render
  const handleSearch = useCallback((e) => {
    setQuery(e.target.value);
  }, []);

  // useMemo — so filtered list isn't recomputed unless photos or query changes
  const filteredPhotos = useMemo(() => {
    return photos.filter((p) =>
      p.author.toLowerCase().includes(query.toLowerCase())
    );
  }, [photos, query]);

  if (loading) return (
    <div className="flex justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent" />
    </div>
  );

  if (error) return (
    <div className="text-center text-red-500 mt-20 text-xl">
      Error: {error}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-6">📸 Photo Gallery</h1>
      <SearchBar query={query} onSearch={handleSearch} />
      <Gallery
        photos={filteredPhotos}
        favourites={state.favourites}
        dispatch={dispatch}
      />
    </div>
  );
}
