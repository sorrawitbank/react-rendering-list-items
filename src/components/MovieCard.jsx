import "./MovieCard.css";

function MovieCard(props) {
  return (
    <article className="movie-card">
      <img src={props.movie.image} alt={props.movie.title.toLowerCase()} />
      <div className="movie-info">
        <span>Title: {props.movie.title}</span>
        <span>Year: {props.movie.year}</span>
        <span>Runtime: {props.movie.runtime}</span>
        <div className="genres">
          <span>Genres:</span>
          {props.movie.genres.map((genre) => (
            <div key={genre} className="genre-badge">
              {genre}
            </div>
          ))}
        </div>
        <span>IMDB Rating: {props.movie.imdbRating}</span>
        <span>IMDB Votes: {props.movie.imdbVotes}</span>
      </div>
    </article>
  );
}

export default MovieCard;
