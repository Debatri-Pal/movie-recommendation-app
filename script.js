const API_KEY = "f7a4211f";
const BASE_URL = "https://www.omdbapi.com/";
// 🔑 API setup


// 📦 Elements
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");

const moviesContainer = document.getElementById("moviesContainer");
const recommendedContainer = document.getElementById("recommendedContainer");
const favoritesContainer = document.getElementById("favoritesContainer");

const modal = document.getElementById("movieModal");
const movieDetails = document.getElementById("movieDetails");
const closeModal = document.getElementById("closeModal");

// 🔍 Search (button)
searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim();
    if (query !== "") {
        fetchMovies(query);
    }
});

// ⌨️ Search (Enter key)
searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        searchBtn.click();
    }
});

// 🎬 Fetch movies
async function fetchMovies(query) {
    try {
        const response = await fetch(`${BASE_URL}?s=${query}&apikey=${API_KEY}`);
        const data = await response.json();

        if (data.Search) {
            displayMovies(data.Search);
            displayRecommended(data.Search);
        } else {
            moviesContainer.innerHTML = "<p>No movies found</p>";
            recommendedContainer.innerHTML = "";
        }
    } catch (error) {
        console.error("Error:", error);
    }
}

// 🖼️ Display search results
function displayMovies(movies) {
    moviesContainer.innerHTML = "";

    movies.forEach(movie => {
        const card = document.createElement("div");
        card.classList.add("movie-card");

        card.innerHTML = `
            <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/150"}">
            <div class="movie-info">
                <h3>${movie.Title}</h3>
                <p>${movie.Year}</p>
                <button class="fav-btn">❤️</button>
            </div>
        `;

        // ❤️ Add to favorites
        const favBtn = card.querySelector(".fav-btn");
        favBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            addToFavorites(movie);
        });

        // 🎯 Click → modal
        card.addEventListener("click", () => {
            getMovieDetails(movie.imdbID);
        });

        moviesContainer.appendChild(card);
    });
}

// ⭐ Recommended movies
function displayRecommended(movies) {
    recommendedContainer.innerHTML = "";

    const recommended = movies.slice(3, 8);

    recommended.forEach(movie => {
        const card = document.createElement("div");
        card.classList.add("movie-card");

        card.innerHTML = `
            <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/150"}">
            <div class="movie-info">
                <h3>${movie.Title}</h3>
                <p>${movie.Year}</p>
                <button class="fav-btn">❤️</button>
            </div>
        `;

        // ❤️ Add to favorites
        const favBtn = card.querySelector(".fav-btn");
        favBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            addToFavorites(movie);
        });

        // 🎯 Click → modal
        card.addEventListener("click", () => {
            getMovieDetails(movie.imdbID);
        });

        recommendedContainer.appendChild(card);
    });
}

// 📄 Fetch movie details
async function getMovieDetails(id) {
    try {
        const response = await fetch(`${BASE_URL}?i=${id}&apikey=${API_KEY}`);
        const data = await response.json();

        showMovieDetails(data);
    } catch (error) {
        console.error("Error:", error);
    }
}

// 🪟 Show modal
function showMovieDetails(movie) {
    modal.classList.remove("hidden");

    movieDetails.innerHTML = `
        <h2>${movie.Title}</h2>
        <img src="${movie.Poster}" style="width:200px; margin:10px 0;">
        <p><strong>Year:</strong> ${movie.Year}</p>
        <p><strong>Rating:</strong> ${movie.imdbRating}</p>
        <p>${movie.Plot}</p>
    `;
}

// ❌ Close modal
closeModal.addEventListener("click", () => {
    modal.classList.add("hidden");
});

// ❤️ Add to favorites
function addToFavorites(movie) {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    const exists = favorites.find(fav => fav.imdbID === movie.imdbID);

    if (!exists) {
        favorites.push(movie);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        displayFavorites();
    }
}

// ❌ Remove from favorites
function removeFromFavorites(id) {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    favorites = favorites.filter(movie => movie.imdbID !== id);

    localStorage.setItem("favorites", JSON.stringify(favorites));
    displayFavorites();
}

// ❤️ Display favorites
function displayFavorites() {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    favoritesContainer.innerHTML = "";

    favorites.forEach(movie => {
        const card = document.createElement("div");
        card.classList.add("movie-card");

        card.innerHTML = `
            <img src="${movie.Poster}">
            <div class="movie-info">
                <h3>${movie.Title}</h3>
                <p>${movie.Year}</p>
                <button class="remove-btn">❌</button>
            </div>
        `;

        // ❌ Remove button
        const removeBtn = card.querySelector(".remove-btn");
        removeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            removeFromFavorites(movie.imdbID);
        });

        // 🎯 Click → modal
        card.addEventListener("click", () => {
            getMovieDetails(movie.imdbID);
        });

        favoritesContainer.appendChild(card);
    });
}

// 🚀 Load favorites on start
displayFavorites();