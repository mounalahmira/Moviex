const BASE_URL = "https://api.themoviedb.org/3";


const TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyNDE5OTU1NGZhOGU3NGYzMDBiYjQwYWEzNDM1NGU4ZCIsIm5iZiI6MTc5NTk0NTU3My4zMTksInN1YiI6IjZiMGJmNDY1MzcxMzJkMmYzYjQ4MTRkMSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.FjpYtoWpWh2kPlMnr1Sj1w8tTK5lIf7qR43DmQ_n-qY";

async function fetchMovies(endpoint) {

    const response = await fetch(
        `${BASE_URL}${endpoint}`,
        {
            headers: {
                Authorization: `Bearer ${TOKEN}`
            }
        }
    );

    if (!response.ok) {
        throw new Error("API Error");
    }

    const data = await response.json();

    return data;
}

export { fetchMovies };