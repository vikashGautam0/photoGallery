const saved = JSON.parse(localStorage.getItem("favourites")) || [];

export const initialState = { favourites: saved };

export function favouritesReducer(state, action) {
    let updated;

    switch (action.type) {
        case "TOGGLE_FAVOURITE":
            const exists = state.favourites.includes(action.id);
            updated = exists
                ? state.favourites.filter((id) => id !== action.id)
                : [...state.favourites, action.id];

            localStorage.setItem("favourites", JSON.stringify(updated));
            return { favourites: updated };

        default:
            return state;
    }
}
