const API_URL =
  "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=3fd2be6f0c70a2a598f084ddfb75487c&page=1";
const IMG_PATH = "https://image.tmdb.org/t/p/w1280";
const SEARCH_API =
  'https://api.themoviedb.org/3/search/movie?api_key=3fd2be6f0c70a2a598f084ddfb75487c&query="';

const main = document.querySelector("#main");
const form = document.querySelector("form");
const empty = document.querySelector(".empty");
//   make an api request to the api
const getMovies = async (url) => {
  empty.style.display = "none";
  main.innerHTML = "";
  const response = await fetch(url);
  const data = await response.json();

  if (data.results.length > 0) {
    displayMovies(data.results);
  } else {
    empty.style.display = "block";
  }
};
getMovies(API_URL);

// display movies

function displayMovies(movies) {
  main.innerHTML = "";
  movies.forEach((movie) => {
    const { poster_path, title, overview, vote_average } = movie;

    const movieDiv = document.createElement("div");
    movieDiv.className = "movie";

    movieDiv.innerHTML = `
        <img src='${IMG_PATH + poster_path}' alt='${title}' >
        <div class= "movie-info">
            <h3>${title} </h3>
            <span>${vote_average} </span>
        </div>
        `;

    main.appendChild(movieDiv);

    // console.log(movie);
  });
}

function assignRatings(vote) {
  if (vote >= 8) {
    return "green";
  } else if (vote >= 5) {
    return "orange";
  } else {
    return "red";
  }
}

const searchInput = document.querySelector("input");
const hiddenSearch = document.querySelector(".hidden-search");
const span = document.querySelector(".hidden-search span");

// work on seacrh fucntion
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const searchValue = searchInput.value.trim();
  // console.log(searchValue);
  if (searchValue) {
    span.textContent = searchValue;
    hiddenSearch.style.display = "block";
    getMovies(SEARCH_API + searchValue);
    searchInput.value = "";
  }
});
