
const movies = [
    {
        id: 1,
        title: "Inception",
        year: 2010,
        genre: "Science-fiction",
        rating: 8.8,
        image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
        description: "Un voleur spécialisé dans l'extraction de secrets entre dans les rêves des autres."
    },
    {
        id: 2,
        title: "Avengers: Endgame",
        year: 2019,
        genre: "Action",
        rating: 8.4,
        image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
        description: "Les Avengers tentent de restaurer l'univers après une terrible catastrophe."
    },
    {
        id: 3,
        title: "Interstellar",
        year: 2014,
        genre: "Science-fiction",
        rating: 8.7,
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        description: "Une équipe explore l'espace pour trouver une nouvelle planète habitable."
    },
    {
        id: 4,
        title: "Spider-Man: Into the Spider-Verse",
        year: 2018,
        genre: "Animation",
        rating: 8.4,
        image: "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg",
        description: "Miles Morales découvre qu'il n'est pas le seul Spider-Man."
    },
    {
        id: 5,
        title: "Gladiator",
        year: 2000,
        genre: "Action",
        rating: 8.5,
        image: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
        description: "Un général romain cherche à se venger après avoir tout perdu."
    },
    {
        id: 6,
        title: "Jurassic Park",
        year: 1993,
        genre: "Aventure",
        rating: 8.2,
        image: "https://image.tmdb.org/t/p/w500/b1xCNnyrPebIc7EWNZIa6jhb1Ww.jpg",
        description: "Des scientifiques donnent vie à des dinosaures dans un parc incroyable."
    }
];

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const movieList = document.getElementById("movie-list");
const favoriteList = document.getElementById("favorite-list");
const searchInput = document.getElementById("search");
const genreSelect = document.getElementById("genre");

function displayMovies(list, container) {
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>Aucun film trouvé.</p>";
        return;
    }

    list.forEach(movie => {
        const isFavorite = favorites.includes(movie.id);

        const card = document.createElement("article");
        card.className = "movie-card";

        card.innerHTML = `
            <img src="${movie.image}" alt="${movie.title}"
                 onerror="this.src='https://placehold.co/300x450?text=Film'">
            <div class="movie-info">
                <h3>${movie.title}</h3>
                <p>${movie.year} • ${movie.genre}</p>
                <p>⭐ ${movie.rating}/10</p>
                <div class="card-actions">
                    <button class="details-btn" data-action="details" data-id="${movie.id}">Détails</button>
                    <button class="favorite-btn" data-action="favorite" data-id="${movie.id}">
                        ${isFavorite ? "❤️" : "♡"}
                    </button>
                </div>
            </div>
        `;

        container.appendChild(card);
    });
}

function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(item => item !== id);
    } else {
        favorites.push(id);
    }

    localStorage.setItem("favorites", JSON.stringify(favorites));
    applyFilters();
}

function applyFilters() {
    const search = searchInput.value.toLowerCase();
    const genre = genreSelect.value;

    const filtered = movies.filter(movie => {
        return movie.title.toLowerCase().includes(search) &&
            (genre === "Tous" || movie.genre === genre);
    });

    displayMovies(filtered, movieList);

    const favoriteMovies = movies.filter(movie =>
        favorites.includes(movie.id)
    );

    displayMovies(favoriteMovies, favoriteList);
}

function showDetails(id) {
    const movie = movies.find(item => item.id === id);

    document.getElementById("movie-details").innerHTML = `
        <h2>${movie.title}</h2>
        <img src="${movie.image}" alt="${movie.title}">
        <p>Année : ${movie.year}</p>
        <p>Genre : ${movie.genre}</p>
        <p>Note : ⭐ ${movie.rating}/10</p>
        <p>${movie.description}</p>
    `;

    document.getElementById("movie-modal").style.display = "flex";
}

document.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);

    if (button.dataset.action === "favorite") {
        toggleFavorite(id);
    }

    if (button.dataset.action === "details") {
        showDetails(id);
    }
});

searchInput.addEventListener("input", applyFilters);
genreSelect.addEventListener("change", applyFilters);

document.getElementById("close-modal").addEventListener("click", () => {
    document.getElementById("movie-modal").style.display = "none";
});

document.getElementById("movie-modal").addEventListener("click", event => {
    if (event.target.id === "movie-modal") {
        event.currentTarget.style.display = "none";
    }
});

applyFilters();
