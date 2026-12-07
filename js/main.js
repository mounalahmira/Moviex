import { fetchMovies } from "./api.js";

const popularMovies = document.querySelector("#popularMovies");
const topRatedMovies = document.querySelector("#topRatedMovies");
const searchforMovies = document.querySelector("#searchforMovies");
const searchMsg = document.querySelector(".search-msg");
const searchInput = document.querySelector("#searchInput");
const searchBtn = document.querySelector("#searchBtn");

function createMovieCard(movie) {
  const year = new Date(movie.release_date).getFullYear();
  const imageURL = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "assets/images/poster.png";

  return `
        <article data-id=${movie.id} class="card p-1 transition duration-300 ease-in-out hover:bg-surface hover:border-gray">
            <div class="card-header relative">
            <div class="absolute top-2 w-full flex justify-between items-center">
                <div
                class="text-accent text-base ml-1 bg-background/60 rounded-sm flex gap-1 items-center px-1"
                >
                <i class="fa-etch fa-solid fa-star"></i>
                <span>${movie.vote_average.toFixed(1)}</span>
                </div>
                <div class="text-primary mr-1 bg-background/60 rounded-sm px-1">
                <i class="fa-regular fa-heart favorite-btn"></i>
                </div>

                <!-- <i class="fa-solid fa-heart"></i> -->
            </div>
            <img
                class="w-full aspect-2/3 object-cover h-54 bg-surface rounded-sm border-none"
                src="${imageURL}"
                alt=""
            />
            </div>
            <div class="card-description">
            <h3 class="font-medium mt-1">${movie.title}</h3>
            <p class="text-secondary text-sm">${year}</p>
            </div>
        </article>
    `;
}

function displayMovies(movies, container) {
  container.innerHTML = movies.map((movie) => createMovieCard(movie)).join("");
}

async function loadPopularMovies() {
  try {
    const data = await fetchMovies("/movie/popular");
    const movies = data.results;

    displayMovies(movies, popularMovies);
  } catch (error) {
    console.error(error);
  }
}
async function loadTopRatedMovies() {
  try {
    const data = await fetchMovies("/movie/top_rated");
    const movies = data.results;

    displayMovies(movies, topRatedMovies);
  } catch (error) {
    console.error(error);
  }
}

async function searchMovies(query) {
  const endpoint = `/search/movie?query=${encodeURIComponent(query)}`;

  const data = await fetchMovies(endpoint);

  return data.results;
}

loadPopularMovies();
loadTopRatedMovies();

searchBtn.addEventListener("click", async () => {
  const query = searchInput.value.trim();

  if (!query) return;

  searchMsg.innerHTML += `<h2 class="font-semibold text-3xl">Search for "<span>${query}</span>"</h2>`;
  try {
    const movies = await searchMovies(query);

    displayMovies(movies, searchforMovies);
  } catch (error) {
    console.error(error);
  }
});

document.querySelector("#popularMovies")
    .addEventListener("click", (event) => {

        const button = event.target.closest("[data-id]");

        if (!button) return;

        const movieId = button.dataset.id;

        window.location.href =
            `details.html?id=${movieId}`;

    });
document.querySelector("#topRatedMovies")
    .addEventListener("click", (event) => {

        const button = event.target.closest("[data-id]");

        if (!button) return;

        const movieId = button.dataset.id;

        window.location.href =
            `details.html?id=${movieId}`;

    });
document.querySelector("#searchforMovies")
    .addEventListener("click", (event) => {

        const button = event.target.closest("[data-id]");

        if (!button) return;

        const movieId = button.dataset.id;

        window.location.href =
            `details.html?id=${movieId}`;

    });

