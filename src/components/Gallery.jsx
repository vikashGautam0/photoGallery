import PhotoCard from "./PhotoCard";

export default function Gallery({ photos, favourites, dispatch }) {
    if (photos.length === 0)
        return <p className="text-center text-gray-500 mt-10">No photos found.</p>;

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {photos.map((photo) => (
                <PhotoCard
                    key={photo.id}
                    photo={photo}
                    isFavourite={favourites.includes(photo.id)}
                    dispatch={dispatch}
                />
            ))}
        </div>
    );
}
