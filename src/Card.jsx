import "./Card.css";

function Card({ movie }) {
  return (
    <div className="movie-card">
      <div className="movie-image-container">
        <img src={movie.image} alt={movie.title} className="movie-image" />
      </div>
      <div className="movie-details">
        <h2 className="movie-title">{movie.title}</h2>
        <div className="movie-info">
          <span className="movie-year">Year: {movie.year}</span>
          <span className="movie-runtime">Runtime: {movie.runtime}</span>
        </div>
        <div className="movie-genres">
          {movie.genres.map((genre, index) => (
            <span key={index} className="genre-tag">
              {genre}
            </span>
          ))}
        </div>
        <div className="movie-rating">
          <span className="imdb-label">IMDB Ratings: </span>
          <span className="imdb-value">{movie.imdbRating}</span>
        </div>
        <div className="movie-votes">
          <span className="imdb-label">IMDB Votes: </span>
          <span className="imdb-value">{movie.imdbVotes}</span>
        </div>
      </div>
    </div>
  );
}

export default Card;

