
import { fetchBooks } from "./api.js";

import {
    addFavourite,
    removeFavourite,
    isFavourite,
    getFavourites
} from "./storage.js";
import {
    validateName,
    validateEmail,
    validateMessage
} from "./validation.js";

// Get book container
const bookContainer = document.getElementById("book-container");
const favouritesContainer = document.getElementById("favourites-container");

// Get category dropdown
const categoryFilter = document.getElementById("category-filter");

// Get search input
const searchInput = document.getElementById("search-input");

// Excluded romance and couple-themed keywords
const excludedKeywords = [
    "romance",
    "romantic",
    "love story",
    "love stories",
    "couple",
    "dating",
    "relationship",
    "wedding",
    "marriage",
    "boyfriend",
    "girlfriend",
    "after",
    "anna todd"
];

// Current search and category
let currentSearch = "";
let currentCategory = "all";

// Display books
function displayBooks(books) {

    if (!bookContainer) return;

    bookContainer.innerHTML = "";

    if (!books || books.length === 0) {
        bookContainer.textContent = "No English books found.";
        return;
    }

    let displayedCount = 0;

    books.forEach(book => {

        // Skip books without covers
        if (!book.cover_i) return;

        // Show only English books
        if (!book.language || !book.language.includes("eng")) {
            return;
        }

        const title = book.title || "Unknown Title";

        // Exclude romance and couple-themed books
        const lowerTitle = title.toLowerCase();

        if (excludedKeywords.some(word => lowerTitle.includes(word))) {
            return;
        }

        const author = book.author_name
            ? book.author_name[0]
            : "Unknown Author";

        const cover = `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;

        // Create book card
        const bookCard = document.createElement("div");
        bookCard.classList.add("book-card");

        // Create cover image
        const bookImage = document.createElement("img");
        bookImage.src = cover;
        bookImage.alt = title;
        bookImage.classList.add("book-cover");

        // Remove card if image fails
        bookImage.onerror = function () {
            bookCard.remove();

            if (bookContainer.children.length === 0) {
                bookContainer.textContent =
                    "No books with available covers found.";
            }
        };

        // Create book title
        const bookTitle = document.createElement("h3");
        bookTitle.textContent = title;

        // Create author
        const bookAuthor = document.createElement("p");
        bookAuthor.textContent = `By ${author}`;

        // Create favourite button
        const favouriteButton = document.createElement("button");
        favouriteButton.classList.add("favorite-btn");

        // Set initial favourite status
        favouriteButton.textContent = isFavourite(book.key) ? "❤️" : "♡";

        favouriteButton.addEventListener("click", function () {

            if (isFavourite(book.key)) {

                removeFavourite(book.key);
                favouriteButton.textContent = "♡";

            } else {

                addFavourite(book);
                favouriteButton.textContent = "❤️";

            }

        });

        // Add elements to card
        bookCard.appendChild(bookImage);
        bookCard.appendChild(bookTitle);
        bookCard.appendChild(bookAuthor);
        bookCard.appendChild(favouriteButton);

        bookContainer.appendChild(bookCard);

        displayedCount++;

    });

    if (displayedCount === 0) {
        bookContainer.textContent = "No matching English books found.";
    }
}

// Display favourite books
function displayFavourites() {

    if (!favouritesContainer) return;

    const favourites = getFavourites();

    favouritesContainer.innerHTML = "";

    if (favourites.length === 0) {
        favouritesContainer.textContent = "No favourite books added yet.";
        return;
    }

    favourites.forEach(book => {

        const bookCard = document.createElement("div");
        bookCard.classList.add("book-card");

        const bookImage = document.createElement("img");
        bookImage.src = `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;
        bookImage.alt = book.title;
        bookImage.classList.add("book-cover");

        const bookTitle = document.createElement("h3");
        bookTitle.textContent = book.title;

        const bookAuthor = document.createElement("p");
        bookAuthor.textContent = `By ${
            book.author_name ? book.author_name[0] : "Unknown Author"
        }`;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove ❤️";
        removeButton.classList.add("favorite-btn");

        removeButton.addEventListener("click", function () {
            removeFavourite(book.key);
            displayFavourites();
        });

        bookCard.appendChild(bookImage);
        bookCard.appendChild(bookTitle);
        bookCard.appendChild(bookAuthor);
        bookCard.appendChild(removeButton);

        favouritesContainer.appendChild(bookCard);

    });
}


// Track latest API request
let latestRequest = 0;

// Load books
async function loadBooks(searchTerm, titleSearch = false) {

    if (!bookContainer) return;

    const requestNumber = ++latestRequest;

    // Loading state
    bookContainer.textContent = "Loading books...";

    try {

        const books = await fetchBooks(searchTerm, titleSearch);

        // Ignore older API responses
        if (requestNumber !== latestRequest) return;

        let filteredBooks = books;

        // Apply prefix search
        if (titleSearch) {
            filteredBooks = books.filter(book =>
                book.title &&
                book.title.toLowerCase().startsWith(searchTerm.toLowerCase())
            );
        }

        // Display books or empty state
        displayBooks(filteredBooks);

    } catch (error) {

        // Ignore older API errors
        if (requestNumber !== latestRequest) return;

        // Error state
        bookContainer.textContent =
            "Unable to load books. Please try again later.";

        console.error("Book loading failed:", error);

    }
}

// Get category search term
function getCategorySearch(category) {

    if (category === "motivation") {
        return "motivation self help";
    }
    else if (category === "fiction") {
        return "fiction adventure";
    }
    else if (category === "mystery") {
        return "mystery thriller";
    }
    else if (category === "finance") {
        return "personal finance";
    }

    return "books";
}

// Initial loading
if (bookContainer) {

    if (categoryFilter) {
        loadBooks("books");
    } else {
        loadBooks("popular");
    }

}

// Category filtering
if (categoryFilter) {

    categoryFilter.addEventListener("change", function () {

        currentCategory = categoryFilter.value;

        currentSearch = searchInput
            ? searchInput.value.trim()
            : "";

        const searchTerm = currentSearch ||
            getCategorySearch(currentCategory);

        loadBooks(searchTerm);

    });

}

// Live prefix search
if (searchInput) {

    searchInput.addEventListener("input", function () {

        currentSearch = searchInput.value.trim();

        if (currentSearch === "") {
            loadBooks(getCategorySearch(currentCategory));
            return;
        }

        loadBooks(currentSearch, true);

    });

}
// Load favourites page
if (favouritesContainer) {
    displayFavourites();
}

// Contact form validation
const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        const nameError = document.getElementById("name-error");
        const emailError = document.getElementById("email-error");
        const messageError = document.getElementById("message-error");
        const formSuccess = document.getElementById("form-success");

        // Clear previous messages
        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";
        formSuccess.textContent = "";

        let isValid = true;

        // Validate name
        if (!validateName(name)) {
            nameError.textContent = "Name must contain at least 3 characters.";
            isValid = false;
        }

        // Validate email
        if (!validateEmail(email)) {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }

        // Validate message
        if (!validateMessage(message)) {
            messageError.textContent = "Message must contain at least 10 characters.";
            isValid = false;
        }

        // Show success message
        if (isValid) {
            formSuccess.textContent = "Thank you! Your message has been submitted.";
            contactForm.reset();
        }

    });

}
