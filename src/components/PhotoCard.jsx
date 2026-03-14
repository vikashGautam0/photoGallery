export default function PhotoCard({ photo, isFavourite, dispatch }) {
    return (
        <div className="rounded-xl overflow-hidden shadow-md bg-white">
            <img
                src={`https://picsum.photos/id/${photo.id}/400/300`}
                alt={photo.author}
                className="w-full h-48 object-cover"
            />
            <div className="p-3 flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700 truncate">{photo.author}</span>
                <button
                    onClick={() => dispatch({ type: "TOGGLE_FAVOURITE", id: photo.id })}
                    className="text-2xl transition-transform hover:scale-125"
                >
                    {isFavourite ? "❤️" : "🤍"}
                </button>
            </div>
        </div>
    );
}
