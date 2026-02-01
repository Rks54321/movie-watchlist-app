const apiKey = "a737a6d7";

/* 🔹 Keywords to load many movies */
const keywords = ["action", "movie", "love", "war", "hero"];

/* 🔹 State variables */
let currentMovies = [];
let currentKeyword = "action";
let currentPage = 1;

/* 🔹 Load movies automatically after login */
window.onload = () => {
    loadInitialMovies();
};

/* 🔹 Load ~100 movies initially */
async function loadInitialMovies() {
    const result = document.getElementById("result");
    result.innerHTML = "<p>Loading movies...</p>";

    let allMovies = [];
    let movieIds = new Set(); // avoid duplicates

    try {
        for (let key of keywords) {
            for (let page = 1; page <= 2; page++) {
                const url = `https://www.omdbapi.com/?s=${encodeURIComponent(
                    key
                )}&page=${page}&apikey=${apiKey}`;

                const response = await fetch(url);
                const data = await response.json();

                if (data.Response === "True") {
                    data.Search.forEach(movie => {
                        if (!movieIds.has(movie.imdbID)) {
                            movieIds.add(movie.imdbID);
                            allMovies.push(movie);
                        }
                    });
                }
            }
        }

        currentMovies = allMovies;
        displayMovies(currentMovies);
    } catch {
        result.innerHTML = "<p>Error loading movies</p>";
    }
}

/* 🔹 Search specific movie */
async function searchMovie() {
    const movie = document.getElementById("movieName").value.trim();
    const result = document.getElementById("result");

    if (movie === "") {
        loadInitialMovies();
        return;
    }

    currentKeyword = movie;
    currentPage = 1;

    const url = `https://www.omdbapi.com/?s=${encodeURIComponent(
        movie
    )}&page=1&apikey=${apiKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.Response === "False") {
            result.innerHTML = "<p>No movies found</p>";
            return;
        }

        currentMovies = data.Search;
        displayMovies(currentMovies);
    } catch {
        result.innerHTML = "<p>Error searching movies</p>";
    }
}

/* 🔹 Infinite Scroll */
window.addEventListener("scroll", async () => {
    if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 200
    ) {
        currentPage++;
        loadMoreMovies();
    }
});

async function loadMoreMovies() {
    const url = `https://www.omdbapi.com/?s=${encodeURIComponent(
        currentKeyword
    )}&page=${currentPage}&apikey=${apiKey}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.Response === "True") {
        currentMovies = currentMovies.concat(data.Search);
        displayMovies(currentMovies);
    }
}

/* 🔹 Sort movies */
function sortMovies(type) {
    if (!type) return;

    if (type === "year") {
        currentMovies.sort((a, b) => (b.Year || 0) - (a.Year || 0));
    }

    if (type === "rating") {
        currentMovies.sort(
            (a, b) =>
                (parseFloat(b.imdbRating) || 0) -
                (parseFloat(a.imdbRating) || 0)
        );
    }

    displayMovies(currentMovies);
}

/* 🔹 Display movies */
function displayMovies(movies) {
    const result = document.getElementById("result");
    result.innerHTML = "";

    movies.forEach(movie => {
        result.innerHTML += `
            <div class="movie-card" onclick="openMovie('${movie.imdbID}')">
                <img
                    src="${
                        movie.Poster !== "N/A"
                            ? movie.Poster
                            : "https://via.placeholder.com/300x450?text=No+Image"
                    }"
                    alt="${movie.Title}"
                >
                <div class="movie-info">
                    <h4>${movie.Title}</h4>
                    <p>${movie.Year}</p>
                </div>
            </div>
        `;
    });
}

/* 🔹 Open movie details (MODAL) */
async function openMovie(imdbID) {
    const url = `https://www.omdbapi.com/?i=${imdbID}&apikey=${apiKey}`;
    const response = await fetch(url);
    const data = await response.json();

    document.getElementById("movieDetails").innerHTML = `
        <img src="${data.Poster}">
        <div class="modal-text">
            <h2>${data.Title}</h2>

            <p><b>⭐ IMDb Rating:</b> ${data.imdbRating}</p>
            <p><b>⏱ Runtime:</b> ${data.Runtime}</p>
            <p><b>🎭 Genre:</b> ${data.Genre}</p>
            <p><b>🎬 Actors:</b> ${data.Actors}</p>
            <p><b>📖 Plot:</b> ${data.Plot}</p>

            <div class="modal-actions">
                <button onclick="watchTrailer('${data.Title}')">
                    ▶ Watch Trailer
                </button>
                <button onclick="addToFavorites('${data.imdbID}')">
                    ❤️ Add to Watchlist
                </button>
            </div>
        </div>
    `;

    document.getElementById("movieModal").style.display = "flex";
}

/* 🔹 Close modal */
function closeModal() {
    document.getElementById("movieModal").style.display = "none";
}

/* 🔹 Watch Trailer (YouTube) */
function watchTrailer(title) {
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(
        title + " trailer"
    )}`;
    window.open(url, "_blank");
}

/* 🔹 Add to Watchlist */
function addToFavorites(imdbID) {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (!favorites.includes(imdbID)) {
        favorites.push(imdbID);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        alert("Added to Watchlist ❤️");
    } else {
        alert("Already in Watchlist");
    }
}

function goToWatchlist() {
    window.location.href = "watchlist.html";
}
