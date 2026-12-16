
const API_URL = "https://openlibrary.org/search.json";

// Popular English books to display on Home page
const popularBooks = [
    "Atomic Habits",
    "The Alchemist",
    "Ikigai",
    "The 5 AM Club",
    "The Power of Your Subconscious Mind",
    "The Little Prince",
    "Harry Potter and the Philosopher's Stone",
    "The Silent Patient",
    "Think Like a Monk",
    "Rich Dad Poor Dad",
    "The Psychology of Money"
];

export async function fetchBooks(searchTerm = "fiction", titleSearch = false) {

    try {

        // Load popular English books
        if (searchTerm === "popular") {

            const results = await Promise.all(

                popularBooks.map(async title => {

                    const response = await fetch(
                        `${API_URL}?title=${encodeURIComponent(title)}&language=eng&limit=10`
                    );

                    if (!response.ok) {
                        throw new Error("Failed to fetch books");
                    }

                    const data = await response.json();

                    return data.docs.find(book =>
                        book.cover_i &&
                        book.language?.includes("eng") &&
                        book.title?.toLowerCase() === title.toLowerCase()
                    ) || null;

                })

            );

            return results.filter(book => book !== null);
        }

        // Search English books
        let searchURL;

        if (titleSearch) {

            searchURL = `${API_URL}?title=${encodeURIComponent(searchTerm)}&language=eng&limit=100`;

        } else {

            searchURL = `${API_URL}?q=${encodeURIComponent(searchTerm)}&language=eng&limit=12`;

        }

        const response = await fetch(searchURL);

        if (!response.ok) {
            throw new Error("Failed to fetch books");
        }

        const data = await response.json();

        // Keep only English books with covers
        return data.docs.filter(book =>
            book.cover_i &&
            book.language?.includes("eng")
        );

    } catch (error) {

        console.error("Error fetching English books:", error);
        return [];

    }
}
