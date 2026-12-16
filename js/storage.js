
const STORAGE_KEY = "bookFinderFavourites";

// Get saved favourite books
export function getFavourites() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

// Add a book to favourites
export function addFavourite(book) {
    const favourites = getFavourites();

    const alreadyExists = favourites.some(
        item => item.key === book.key
    );

    if (!alreadyExists) {
        favourites.push(book);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));
    }
}

// Remove a book from favourites
export function removeFavourite(bookKey) {
    const favourites = getFavourites();

    const updatedFavourites = favourites.filter(
        book => book.key !== bookKey
    );

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedFavourites));
}

// Check whether a book is already a favourite
export function isFavourite(bookKey) {
    const favourites = getFavourites();

    return favourites.some(book => book.key === bookKey);
}
