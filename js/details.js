import { fetchMovies } from "./api.js";
// import {displayMovies} from "./main.js"

const movieDetails = document.querySelector(".movie-details");

const params = new URLSearchParams(window.location.search);
const movieId = params.get("id");

function minutesToTime(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = Math.floor(totalMinutes % 60);

  const formattedHours = String(hours);
  const formattedMinutes = String(minutes).padStart(2, "0");

  return `${formattedHours}h ${formattedMinutes}m`;
}

function displayMovieDitails(movie, container) {
  const date = new Date(movie.release_date);

  const formatted = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long", // "numeric", "2-digit", "short", "long"
    day: "2-digit",
  }).format(date);

  console.log(formatted);

  const imagePoster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "assets/images/poster.png";
  const imageBackdrop = movie.poster_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : "assets/images/poster.png";

  const details = `
        <!-- Backdrop -->
            <div class="relative h-55 md:h-64 overflow-hidden bg-surface">
                <img
                src="${imageBackdrop}"
                alt=""
                class="h-full w-full object-cover"
                />

                <div
                class="absolute inset-0 bg-gradient-to-t from-background to-transparent"
                ></div>
            </div>

            <article class="relative mx-5 max-w-7xl md:mx-auto">
                <!-- Movie Header -->
                <div
                class="relative -top-14 grid grid-cols-[1fr_2fr] grid-rows-[2fr_.5fr_.5fr] gap-4 px-0 [grid-template-areas:'poster_info'_'release_release'_'favorite_favorite'] md:mx-12 md:grid-cols-[1fr_1.5fr_1.5fr] md:grid-rows-[2fr_1fr] md:[grid-template-areas:'poster_info_release'_'poster_favorite_favorite']"
                >
                <!-- Poster -->
                <figure class="[grid-area:poster] relative z-10">
                    <img
                    src="${imagePoster}"
                    alt="Interstellar movie poster"
                    class="aspect-2/3 h-41.25 w-27.5 rounded-sm object-cover md:h-97.5 md:w-65"
                    />
                </figure>

                <!-- Movie Information -->
                <div
                    class="[grid-area:info] flex flex-col justify-center gap-2 pt-10 md:justify-between md:pt-20"
                >
                    <p class="text-sm font-medium uppercase text-secondary">
                    Movie Details
                    </p>

                    <h1 class="mt-2 text-3xl font-semibold md:text-6xl">
                    ${movie.title}
                    </h1>

                    <p class="mt-2 text-lg font-semibold text-accent">${movie.vote_average.toFixed(1)} / 10</p>
                </div>

                <!-- Release Information -->
                <dl
                    class="[grid-area:release] flex flex-col justify-start gap-2 text-sm text-secondary md:flex-row md:items-end md:gap-10"
                >
                    <div>
                    <dt class="sr-only">Release date</dt>
                    <dd>
                        <span aria-hidden="true">Release date: </span>
                        <time datetime="2014-11-07">${formatted}</time>
                    </dd>
                    </div>

                    <div>
                    <dt class="sr-only">Duration</dt>
                    <dd>Duration: ${minutesToTime(movie.runtime)}</dd>
                    </div>
                </dl>

                <!-- Genres and Favorite -->
                <div
                    class="[grid-area:favorite] flex flex-col items-start md:justify-center"
                >
                    <ul class="mb-4 flex flex-wrap gap-2" aria-label="Movie genres">
                    ${movie.genres.map((genre) => {
                      return `<li class="genre-tag">${genre.name}</li>`;
                    })}
                    </ul>

                    <button type="button" class="btn btn-primary md:w-fit">
                    Add to Favorites
                    </button>
                </div>
                </div>

                <!-- Movie Description -->
                <div class="relative -top-14 mt-4 md:px-12">
                <hr class="border-gray" />

                <div class="md:grid md:grid-cols-[.7fr_2fr]">
                    <!-- Section Heading -->
                    <h2 class="my-2 text-2xl font-semibold">About the movie</h2>

                    <!-- Description and Director -->
                    <div class="md:mt-3">
                    <p class="text-primary/90">
                        ${movie.overview}
                    </p>

                   
                    </div>
                </div>
                </div>
            </article>
        `;

  container.innerHTML = details;
}

async function loadMovieDetails() {
  try {
    const movie = await fetchMovies(`/movie/${movieId}`);

    displayMovieDitails(movie, movieDetails);
    // console.log(movie);
  } catch (error) {
    console.error(error);
  }
}

loadMovieDetails();
