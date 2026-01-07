import "./App.css";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        <h1 className="movie-list-title">Movie List Section</h1>
        <div className="movie-list-container">
          {movies.map((movie, index) => (
            <div className="movie-list-item" key={movie.title}>
              <img
                className="movie-list-item-img"
                src={movie.image}
                alt={movie.title}
              />
              <div className="movie-list-item-details">
                <p>Title: {movie.title}</p>
                <p>Year: {movie.year}</p>
                <p>Runtime: {movie.runtime}</p>
                <div className="movie-genres">
                  <span>Genres: </span>
                  {movie.genres.map((genre, genreIndex) => (
                    <span key={genre} className="genre-tag">
                      {genre}
                    </span>
                  ))}
                </div>

                <p>IMDB Ratings: {movie.imdbRating}</p>
                <p>IMDB Votes: {movie.imdbVotes}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;
