let movies = [];

fetch("http://localhost:3000/api/movies")
  .then(response => response.json())
  .then(data => {
    movies = data;
    populateGenres(movies);
    renderTable(movies);
  })
  .catch(error => console.error(error));

function renderTable(data) {
  const tbody = document.getElementById("table-body");
  tbody.innerHTML = "";

  data.forEach(movie => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${movie.title}</td>
      <td>${movie.year}</td>
      <td>${movie.genre}</td>
      <td>${movie.rating}</td>
    `;
    tbody.appendChild(row);
  });
}

function populateGenres(data) {
  const select = document.getElementById("genre");
  const genres = [...new Set(data.map(m => m.genre))];

  genres.forEach(genre => {
    const option = document.createElement("option");
    option.value = genre;
    option.textContent = genre;
    select.appendChild(option);
  });
}

// filter Event Listener
document.getElementById("genre").addEventListener("change", (e) => {
  const selected = e.target.value;
  const filtered = selected === "all" ? movies : movies.filter(m => m.genre === selected);
  renderTable(filtered);
});

//sort event listener
document.getElementById("sort").addEventListener("change", (e) => {
  const sortValue = e.target.value;
  let sortedMovies = [...movies]; 

  switch (sortValue) {
    case "year-asc":
      sortedMovies.sort((a, b) => a.year - b.year);
      break;
    case "year-desc":
      sortedMovies.sort((a, b) => b.year - a.year);
      break;
    case "rating-asc":
      sortedMovies.sort((a, b) => a.rating - b.rating);
      break;
    case "rating-desc":
      sortedMovies.sort((a, b) => b.rating - a.rating);
      break;
    default:
      // no sort
      break;
  }

  // Apply current genre filter
  const selectedGenre = document.getElementById("genre").value;
  const filtered = selectedGenre === "all" ? sortedMovies : sortedMovies.filter(m => m.genre === selectedGenre);

  renderTable(filtered);
});
