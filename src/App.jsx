import "./App.css";
import Card from "./Card";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        {movies.map((movie, index) => (
          <Card key={index} movie={movie} />
        ))}
      </section>
    </div>
  );
}

export default App;
