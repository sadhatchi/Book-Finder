# Book Finder & Reading List

## Project Overview

Book Finder & Reading List is a responsive web application that helps users discover books and manage their favourite reading list.

Users can explore books, search by title, filter books by category, and save or remove their favourite books.

## Project Objectives

- Discover and search for books.
- Display book titles, authors, and cover images.
- Filter books by category.
- Display English-language books.
- Add and remove books from favourites.
- Store favourite books using browser localStorage.
- Validate contact form inputs.
- Provide a responsive design for different screen sizes.

## Technologies Used

- HTML5 – Website structure
- CSS3 – Styling and responsive design
- JavaScript (ES6+) – Website functionality
- Fetch API – Retrieve book information
- Open Library API – Book data
- localStorage – Save favourite books
- Git – Version control
- GitHub – Repository hosting

## Features

### 1. Home Page
- Displays popular books.
- Provides navigation to other pages.

### 2. Explore Page
- Search books by title.
- Filter books by category.
- Display English-language books.
- Show book covers and author names.

### 3. Favourites Page
- Add books to favourites.
- Remove books from favourites.
- Save favourite books using localStorage.
- Maintain saved books after refreshing the page.

### 4. Contact Page
- Contact form with name, email, and message fields.
- Input validation.
- Displays error and success messages.

### 5. Responsive Design
- Desktop layout.
- Tablet layout.
- Mobile layout.

## Project Structure

```text
book-finder-reading-list/
│
├── index.html
│
├── pages/
│   ├── explore.html
│   ├── favourites.html
│   └── contact.html
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── app.js
│   ├── api.js
│   ├── storage.js
│   └── validation.js
│
├── images/
│
├── docs/
│   ├── requirements.md
│   ├── sitemap.md
│   ├── wireframe-desktop.png
│   └── wireframe-mobile.png
│
├── screenshots/
│
├── README.md
├── TODO.md
└── .gitignore
```

## API Used

**Open Library API**

API URL: https://openlibrary.org/search.json

The Fetch API is used to retrieve book information from Open Library.

## Installation and Usage

1. Clone the GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if it is not already installed.
4. Open `index.html` using Live Server.
5. Explore books, search by title, and manage favourite books.

## GitHub Repository

https://github.com/sadhatchi/Book-Finder

## Day 17 – API State Handling

The application handles different API states:

- Loading: Displays a loading message while fetching books.
- Success: Displays the retrieved book cards.
- Empty: Displays a message when no books are found.
- Error: Displays an error message when the API request fails.

### Testing Screenshots

- API Success: `screenshots/day17-success.png`
- Empty State: `screenshots/day17-empty.png`
- Error State: `screenshots/day17-error.png`

## Author

Student Project – HackGeniX Day 15 & Day 16