const template = document.querySelector("#movie-card-template");
const popularMovies = document.getElementById("#popularMovies");

// Clone the template content (true ensures nested elements are included)
const clone = template.content.cloneNode(true);

// Populate the cloned elements

// Append to the live DOM to render it
popularMovies.appendChild(clone);