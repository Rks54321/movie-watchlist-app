const apiKey = "a737a6d7";

window.onload = () => {
    loadWatchlist();
};

async function loadWatchlist() {
    const result = document.getElementById("result");
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (favorites.length === 0) {
        result.innerHTML = "<p>No movies in watchlist ❤️</p>";
        return;
    }

    result.innerHTML = "";

    for (let imdbID of favorites) {
        const url = `https://www.omdbapi.com/?i=${imdbID}&apikey=${apiKey}`;
        const response = await fetch(url);
        const data = await response.json();

        result.innerHTML += `
            <div class="movie-card">
                <img src="${data.Poster}">
                <div class="movie-info">
                    <h4>${data.Title}</h4>
                    <p>${data.Year}</p>

                    <!-- REMOVE BUTTON -->
                    <button 
                        class="remove-btn"
                        onclick="removeFromWatchlist('${imdbID}')">
                        ❌ Remove
                    </button>
                </div>
            </div>
        `;
    }
}

/* 🔥 REMOVE MOVIE FROM WATCHLIST */
function removeFromWatchlist(imdbID) {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    favorites = favorites.filter(id => id !== imdbID);
    localStorage.setItem("favorites", JSON.stringify(favorites));

    loadWatchlist(); // refresh UI
}

/* Back to movie page */
function goBack() {
    window.location.href = "movie.html";
}
